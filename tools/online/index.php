<?php
// Shared hosting entry point. Put this file alone in /multiplayer/.
// The database must be outside every domain's public directory.
declare(strict_types=1);
ini_set('display_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
header('Vary: Origin');
function reply(array $data, int $status=200): never {
    http_response_code($status);
    echo json_encode((object)$data,JSON_UNESCAPED_SLASHES|JSON_THROW_ON_ERROR);
    exit;
}
function fail(int $status,string $error): never { reply(['error'=>$error],$status); }
function run(string $sql,...$args): PDOStatement {
    global $db;
    $q=$db->prepare($sql);
    $q->execute($args);
    return $q;
}
function key48($k): bool { return is_string($k) && preg_match('/^[a-f0-9]{48}$/D',$k)===1; }
function ticket(string $owner,string $id): string { return hash_hmac('sha256','v2-online:'.$id,$owner); }
function secret(): string { return bin2hex(random_bytes(24)); }

// All player records are separate from the transient room database tables.
// Addresses are used for delivery. Only a keyed account ID is persisted.
function limitHits(string $bucket,int $seconds,int $max):void {
    $now=time();
    $key=hash('sha256',$bucket.'/'.intdiv($now,$seconds));
    run('INSERT INTO limits VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET hits=hits+1',$key,$now+$seconds);
    if (run('SELECT hits FROM limits WHERE bucket=?',$key)->fetchColumn()>$max) fail(429,'Too many attempts. Try again later.');
}
function nameOK($s):bool {
    return is_string($s) && preg_match("/^[\\p{L}\\p{M}\\p{N} '.-]{2,18}$/uD",$s)===1 && preg_match_all('/\p{L}/u',$s)>=2;
}
function initialHero($cls,$name):object {
    // The same level-one kit as plain() in src/game/outfitting.js.
    $starters=[
        'paladin'=>['pilgrim','paladin.1.0','chapel_mace','pilgrim_shield'],
        'ranger'=>['poacher','ranger.0.0','poacher_bow','leather_quiver'],
        'wizard'=>['cartographer','wizard.0.0','compass_staff','map_tome'],
        'necromancer'=>['archivist','necromancer.0.0','bone_wand','skull_orb'],
        'barbarian'=>['pitborn','barbarian.0.0','pit_axe','pit_axe'],
        'dragoon'=>['cliffporter','dragoon.0.0','cliff_spear','frost_skull'],
        'totem_master'=>['carver','totem_master.2.0','mask_staff','mask_idol'],
        'death_knight'=>['honourguard','death_knight.0.0','executioner','frost_skull'],
        'arcane_sorcerer'=>['orrerykeeper','arcane_sorcerer.0.0','star_wand','star_orb'],
        'carrion_witch'=>['crowwife','carrion_witch.0.0','crow_crook','plague_lantern'],
        'bard'=>['tragedian','bard.0.0','road_lute',''],
        'slime_lord'=>['runaway','slime_lord.0.0','bubbling_mace','slime_jar'],
        'boomerang_knight'=>['falconer','boomerang_knight.0.0','copper_rang','copper_rang'],
        'lancer'=>['gatewarden','lancer.0.0','gate_lance','gate_shield'],
        'dragon_knight'=>['scalesmith','dragon_knight.0.0','dragon_sword','scale_shield'],
        'gunner'=>['powdermaster','gunner.0.0','powder_pistol','powder_pistol'],
        'monk'=>['mendicant','monk.0.0','lotus_staff','sutra_tome'],
        'rogue'=>['nightblade','rogue.0.0','black_dagger','black_dagger'],
        'ninja'=>['shadow','ninja.0.0','night_katana','nunchaku'],
        'vampire'=>['communicant','vampire.0.0','blood_rapier','silver_chalice'],
    ];
    if (!is_string($cls)||!isset($starters[$cls])||!nameOK($name)) fail(400,'Choose a class and a valid name.');
    [$own,$skill,$weapon,$off]=$starters[$cls];
    $gear=['weapon'=>['id'=>1,'slot'=>'weapon','lvl'=>1,'q'=>0,'model'=>$weapon,'dmg'=>[5,8],'stats'=>(object)[],'name'=>'What They Came With']];
    if ($off!=='') $gear['offhand']=['id'=>2,'slot'=>'offhand','lvl'=>1,'q'=>0,'model'=>$off,'armor'=>4,'stats'=>(object)[],'name'=>'What They Kept'];
    return (object)['name'=>$name,'cls'=>$cls,'lvl'=>1,'xp'=>0,'gold'=>0,'pts'=>1,'ranks'=>[$skill=>1],
       'slots'=>array_fill(0,6,null),'basic'=>$skill,'gear'=>$gear,'bag'=>[],'depth'=>1,'own'=>$own,'kills'=>0,
       'best'=>1,'auto'=>true,'autoSkills'=>true,'autoNails'=>true,'flasks'=>3,'seen'=>(object)[],
       'nails'=>[],'wounds'=>(object)[],'scars'=>0,'v'=>2,'at'=>'herrington_hollow','savedAt'=>time()*1000];
}
function safeData($value):bool {
    if (is_string($value)) return !strpbrk($value,"<>") && !str_contains($value,"\0") && strlen($value)<=16384;
    if (is_float($value)) return is_finite($value);
    if (is_object($value)||is_array($value)) foreach ($value as $k=>$child) {
        if (in_array($k,['__proto__','constructor','prototype'],true)||strpbrk((string)$k,'<>')||!safeData($child)) return false;
    }
    return true;
}
function validProgress(object $h,object $was,int $elapsed):bool {
    if (($h->cls??null)!==$was->cls || !nameOK($h->name??null) || !is_object($h->gear->weapon??null) ||
        !is_array($h->bag??null) || count($h->bag)>512 || !is_object($h->ranks??null) ||
        !is_array($h->slots??null)||count($h->slots)!==6 || !safeData($h)) return false;
    foreach (['lvl','gold','xp','kills','scars'] as $k)
        if (!isset($h->$k)||!is_int($h->$k)||$h->$k<0||$h->$k>9007199254740991) return false;
    $seconds=max(1,min(90,$elapsed));
    if ($h->lvl<$was->lvl||$h->lvl>min(100,$was->lvl+3+intdiv($seconds,2))||$h->kills<$was->kills||
        $h->kills>$was->kills+200+80*$seconds||$h->gold>$was->gold+1000000+50000*$seconds||
        $h->scars<$was->scars||$h->scars>$was->scars+50+$seconds) return false;
    foreach ($h->gear as $item) if ($item!==null && (!is_object($item)||!is_int($item->q??null)||$item->q<0||$item->q>6)) return false;
    return true;
}
// Credentials attach to the original email-derived uid. Verified setup is a
// short-lived, single-use capability distinct from every gameplay session.
function passwordSpec():array {
    return defined('PASSWORD_ARGON2ID') ?
        [PASSWORD_ARGON2ID,['memory_cost'=>19456,'time_cost'=>2,'threads'=>1]] :
        [PASSWORD_BCRYPT,['cost'=>12]];
}
function passwordInput(string $password, string $algo):string {
    // PHP bcrypt limits inputs to 72 bytes. Bind the whole password on hosts
    // without Argon2id, using a separate domain from the account identifier.
    if ($algo!==PASSWORD_BCRYPT) return $password;
    $seed=run('SELECT seed FROM settings WHERE id=1')->fetchColumn();
    return base64_encode(hash_hmac('sha384',"v2-password\0".$password,$seed,true));
}
function makePassword(string $password):string {
    [$algo,$options]=passwordSpec();
    return password_hash(passwordInput($password,$algo),$algo,$options);
}
function deviceCookie(?string $value):void {
    $age=$value===null?0:2592000;
    header('Set-Cookie: __Host-v2remember='.($value??'').'; Path=/; Max-Age='.$age.'; Secure; HttpOnly; SameSite=None; Partitioned');
}
function forgetDevice(string $id):void {
    run('UPDATE accounts SET lease=NULL,until=0 WHERE lease IN (SELECT sid FROM device_sessions WHERE device=?)',$id);
    run('DELETE FROM sessions WHERE id IN (SELECT sid FROM device_sessions WHERE device=?)',$id);
    run('DELETE FROM devices WHERE id=?',$id);
}
// Caller holds BEGIN IMMEDIATE. The browser cannot read the persistent cookie.
function issueSession(string $uid,string $username,bool $remember=false,?array $device=null):never {
    global $db,$now;
    $session=secret(); $sid=hash('sha256',$session);
    $reply=['session'=>$session,'username'=>$username];
    if ($remember) {
        $raw=secret();
        $device=['id'=>secret(),'expires'=>$now+2592000];
        run('INSERT INTO devices VALUES(?,?,?,?)',$device['id'],$uid,hash('sha256',$raw),$device['expires']);
        $reply['device']=$device['id'];
    }
    $expires=min($now+43200,$device['expires']??PHP_INT_MAX);
    run('INSERT INTO sessions VALUES(?,?,?)',$sid,$uid,$expires);
    if ($device) run('INSERT INTO device_sessions VALUES(?,?)',$sid,$device['id']);
    $db->exec('COMMIT');
    if ($remember) deviceCookie($raw);
    reply($reply);
}
function credentials(string $action,array $m):never {
    global $db,$now,$origin;
    if ($action==='resume') {
        $cookie=$_COOKIE['__Host-v2remember']??null;
        if (!$origin||!key48($cookie)||!key48($m['device']??null)) fail(401,'Sign in again.');
        $db->exec('BEGIN IMMEDIATE');
        $device=run('SELECT d.*,c.username FROM devices d JOIN credentials c ON c.uid=d.uid
          WHERE d.id=? AND d.digest=? AND d.expires>?',$m['device'],hash('sha256',$cookie),$now)->fetch();
        if (!$device) fail(401,'Sign in again.');
        if (($m['check']??false)===true) { $db->exec('COMMIT'); reply(['ok'=>true]); }
        issueSession($device['uid'],$device['username'],false,$device);
    }
    $name=$m['username']??null;
    $pass=$m['password']??null;
    if (!is_string($name)||!preg_match('/^[A-Za-z0-9_]{3,24}$/D',$name))
        fail(400,'Use 3–24 letters, numbers or underscores for your username.');
    if (!is_string($pass)||strlen($pass)>512||str_contains($pass,"\0")||!preg_match('/^.{15,128}$/usD',$pass))
        fail(400,'Use 15–128 characters for your password.');
    $remember=($m['remember']??false)===true;
    if ($action==='login') {
        limitHits('login/'.$_SERVER['REMOTE_ADDR'],600,40);
        limitHits('login-name/'.strtolower($name),600,15);
        $c=run('SELECT * FROM credentials WHERE username=?',$name)->fetch();
        // Keep password work outside the database write lock.
        if (!$c) { makePassword($pass); fail(403,'Incorrect username or password.'); }
        $algo=password_get_info($c['password'])['algo'];
        if (!$algo || !password_verify(passwordInput($pass,$algo),$c['password'])) fail(403,'Incorrect username or password.');
        $db->exec('BEGIN IMMEDIATE');
        if (!run('SELECT 1 FROM credentials WHERE uid=? AND password=?',$c['uid'],$c['password'])->fetchColumn())
            fail(403,'Sign in again with your new password.');
        issueSession($c['uid'],$c['username'],$remember);
    }
    $setup=$m['setup']??null;
    if (!key48($setup)) fail(403,'Verify your email first.');
    $proof=hash('sha256',$setup);
    limitHits('setup/'.$_SERVER['REMOTE_ADDR'],600,24);
    $uid=run('SELECT uid FROM setups WHERE proof=? AND expires>?',$proof,$now)->fetchColumn();
    if (!$uid) fail(403,'Verification expired. Request another code.');
    if (trim($pass)==='' || strcasecmp(trim($pass),$name)===0 ||
        in_array(strtolower(trim($pass)),['password1234567','123456789012345','1234567890123456','qwertyuiopasdfgh','passwordpassword'],true))
        fail(400,'Choose a less predictable password.');
    $digest=makePassword($pass);
    $db->exec('BEGIN IMMEDIATE');
    if (!run('DELETE FROM setups WHERE uid=? AND proof=? AND expires>?',$uid,$proof,time())->rowCount())
        fail(403,'Verification expired. Request another code.');
    if ($action==='register') {
        if (!run('INSERT OR IGNORE INTO credentials VALUES(?,?,?)',$uid,$name,$digest)->rowCount()) {
            $db->exec('ROLLBACK');
            fail(409,'Username already in use. Choose another or recover your account.');
        }
    } elseif (!run('UPDATE credentials SET password=? WHERE uid=? AND username=?',$digest,$uid,$name)->rowCount()) {
        $db->exec('ROLLBACK');
        fail(409,'Verify your email again before resetting your password.');
    }
    run('DELETE FROM challenges WHERE uid=?',$uid);
    run('DELETE FROM sessions WHERE uid=?',$uid);
    run('DELETE FROM devices WHERE uid=?',$uid);
    run('UPDATE accounts SET lease=NULL,until=0 WHERE uid=?',$uid);
    issueSession($uid,$name,$remember);
}

function playerAPI(string $action,array $m,string $raw):void {
    global $db,$now;
    if (in_array($action,['login','register','reset','resume'],true)) credentials($action,$m);
    if ($action==='request') {
        $email=$m['email']??null;
        if (!is_string($email)||strlen($email)>254||!filter_var($email,FILTER_VALIDATE_EMAIL)||preg_match('/[\r\n]/',$email))
            fail(400,'Enter a valid email address.');
        $email=trim($email);
        $uid=hash_hmac('sha256',strtolower($email),run('SELECT seed FROM settings WHERE id=1')->fetchColumn());
        limitHits('send/'.$_SERVER['REMOTE_ADDR'],600,8);
        limitHits('address/'.$uid,600,4);
        limitHits('delivery',3600,200);
        $challenge=secret();
        $code=(string)random_int(10000000,99999999);
        $hash=hash('sha256',$challenge);
        $q=run('INSERT INTO challenges VALUES(?,?,?,?,0) ON CONFLICT(uid) DO UPDATE SET challenge=excluded.challenge,
            pin=excluded.pin,expires=excluded.expires,tries=0 WHERE challenges.expires<=?',
            $uid,$hash,hash_hmac('sha256',$code,$challenge),$now+600,$now+540);
        if (!$q->rowCount()) fail(429,'Wait one minute before requesting another code.');
        $sent=mail($email,'Your Velscour 2 sign-in code',"Your Velscour 2 code is $code. It expires in 10 minutes.\r\nEnter it only in the game. Do not share it with anyone.\r\nIf you did not request a code, ignore this message.",
          ['From'=>'Velscour 2 <noreply@velscour.com>',
           'Date'=>gmdate('D, d M Y H:i:s O'),'Message-ID'=>'<'.secret().'@velscour.com>',
           'MIME-Version'=>'1.0','Content-Type'=>'text/plain; charset=UTF-8','Content-Transfer-Encoding'=>'7bit'],
          '-fnoreply@velscour.com');
        if (!$sent) {
            run('DELETE FROM challenges WHERE challenge=?',$hash);
            fail(503,'The sign-in email could not be sent. Try again later.');
        }
        reply(['challenge'=>$challenge]);
    }
    if ($action==='verify') {
        $challenge=$m['challenge']??null; $pin=$m['pin']??null;
        if (!key48($challenge)||!is_string($pin)||!preg_match('/^[0-9]{8}$/D',$pin)) fail(400,'Enter the eight-digit code.');
        limitHits('verify/'.$_SERVER['REMOTE_ADDR'],600,40);
        $hash=hash('sha256',$challenge);
        $db->exec('BEGIN IMMEDIATE');
        $c=run('SELECT * FROM challenges WHERE challenge=? AND expires>? AND tries<5',$hash,$now)->fetch();
        if (!$c||!hash_equals($c['pin'],hash_hmac('sha256',$pin,$challenge))) {
            run('UPDATE challenges SET tries=tries+1 WHERE challenge=?',$hash);
            $db->exec('COMMIT');
            fail(403,'Incorrect or expired code. Check your latest email.');
        }
        $uid=$c['uid']; $session=secret();
        run('DELETE FROM challenges WHERE uid=?',$uid);
        run('INSERT OR IGNORE INTO accounts(uid) VALUES(?)',$uid);
        $username=run('SELECT username FROM credentials WHERE uid=?',$uid)->fetchColumn();
        if (($m['setup']??false)===true) {
            $proof=secret();
            run('INSERT OR REPLACE INTO setups VALUES(?,?,?)',$uid,hash('sha256',$proof),$now+600);
            $db->exec('COMMIT');
            reply(['setup'=>$proof,'username'=>$username?:null]);
        }
        if ($username!==false) {
            $db->exec('COMMIT');
            fail(403,'Reload to sign in with your username and password.');
        }
        run('INSERT INTO sessions VALUES(?,?,?)',hash('sha256',$session),$uid,$now+43200);
        $db->exec('COMMIT');
        reply(['session'=>$session]);
    }
    if (!key48($m['session']??null)) fail(401,'Sign in to play online.');
    $sid=hash('sha256',$m['session']);
    $uid=run('SELECT uid FROM sessions WHERE id=? AND expires>?',$sid,$now)->fetchColumn();
    if (!$uid) fail(401,'Your session ended. Sign in again.');
    if (in_array($action,['create','join'],true)) return;
    if ($action==='logout') {
        $db->exec('BEGIN IMMEDIATE');
        $device=run('SELECT device FROM device_sessions WHERE sid=?',$sid)->fetchColumn();
        if ($device) {
            $raw=$_COOKIE['__Host-v2remember']??'';
            if (key48($raw) && run('SELECT 1 FROM devices WHERE id=? AND digest=?',$device,hash('sha256',$raw))->fetchColumn())
                deviceCookie(null);
            forgetDevice($device);
        }
        run('UPDATE accounts SET lease=NULL,until=0 WHERE uid=? AND lease=?',$uid,$sid);
        run('DELETE FROM sessions WHERE id=?',$sid);
        $db->exec('COMMIT');
        reply([]);
    }
    if ($action==='backup') {
        $file=is_string($m['file']??null)?base64_decode($m['file'],true):false;
        if (!$file||strlen($file)>6291456||strlen($file)<48||substr($file,0,4)!=='V2B1') fail(400,'Invalid encrypted backup.');
        $updated=run('UPDATE accounts SET backup=?,backed=? WHERE uid=? AND backed=?',$m['file'],max($now,1+(int)($m['backed']??0)),$uid,$m['backed']??-1);
        if (!$updated->rowCount()) fail(409,'The backup changed. Reopen the backup screen.');
        reply(['saved'=>true]);
    }
    if ($action==='download') {
        $backup=run('SELECT backup FROM accounts WHERE uid=?',$uid)->fetchColumn();
        if (!$backup) fail(404,'No offline backup on this account.');
        reply(['file'=>$backup]);
    }
    $db->exec('BEGIN IMMEDIATE');
    $a=run('SELECT revision,shared,backed,lease,until,receipt FROM accounts WHERE uid=?',$uid)->fetch();
    if ($action==='roster') {
        $heroes=[];
        foreach (run('SELECT slot,body FROM heroes WHERE uid=?',$uid) as $r) $heroes[$r['slot']]=json_decode($r['body']);
        $db->exec('COMMIT');
        reply(['heroes'=>(object)$heroes,'shared'=>json_decode($a['shared']??'null'),'revision'=>$a['revision'],'backed'=>$a['backed']]);
    }
    if ($action==='release') {
        run('UPDATE accounts SET lease=NULL,until=0 WHERE uid=? AND lease=?',$uid,$sid);
        $db->exec('COMMIT'); reply([]);
    }
    if ($a['lease']!==$sid && $a['until']>$now) fail(409,'This account is playing elsewhere. Close that game or wait 45 seconds.');
    $receipt=hash('sha256',$raw);
    if ($action==='save' && $a['receipt']===$receipt && $a['lease']===$sid) {
        $db->exec('COMMIT'); reply(['revision'=>$a['revision']]);
    }
    if ($a['revision']!==($m['revision']??null)) fail(409,'Your roster changed on another device. Reopen Online Multiplayer.');
    $slot=$m['slot']??'';
    if (!is_string($slot)) fail(400,'Invalid hero.');
    $old=run('SELECT body,updated FROM heroes WHERE uid=? AND slot=?',$uid,$slot)->fetch();
    $revision=$a['revision'];
    if ($action==='start') {
        if ($slot==='') {
            if (run('SELECT COUNT(*) FROM heroes WHERE uid=?',$uid)->fetchColumn()>=60) fail(409,'This account already has 60 heroes.');
            $hero=initialHero($m['cls']??null,$m['name']??null);
            $slot=secret();
            run('INSERT INTO heroes VALUES(?,?,?,?)',$uid,$slot,json_encode($hero),$now);
            $revision++;
        } elseif (!$old) fail(404,'Choose an online hero on your account.');
        run('UPDATE accounts SET revision=?,lease=?,until=?,active=?,receipt=NULL WHERE uid=?',$revision,$sid,$now+45,$slot,$uid);
        $db->exec('COMMIT'); reply(['slot'=>$slot,'revision'=>$revision]);
    }
    if (!$old) fail(404,'Choose an online hero on your account.');
    $was=json_decode($old['body']);
    if ($action==='rename') {
        if (!nameOK($m['name']??null)) fail(400,'Choose a valid name.');
        $was->name=$m['name'];
        run('UPDATE heroes SET body=? WHERE uid=? AND slot=?',json_encode($was),$uid,$slot);
        run('UPDATE accounts SET revision=revision+1,receipt=NULL WHERE uid=?',$uid);
        $db->exec('COMMIT'); reply(['revision'=>$revision+1]);
    }
    if ($action!=='save'||$a['lease']!==$sid||run('SELECT active FROM accounts WHERE uid=?',$uid)->fetchColumn()!==$slot)
        fail(409,'Reopen your online hero before saving.');
    $data=json_decode($raw,false,60,JSON_THROW_ON_ERROR);
    $hero=$data->hero??null; $shared=$data->shared??null;
    if (!is_object($hero)||!validProgress($hero,$was,$now-$old['updated'])||
        ($shared!==null && (!is_object($shared)||!is_array($shared->bag??null)||!safeData($shared))))
        fail(422,'Online progress could not be validated. Your previous save is safe.');
    $hero->savedAt=$now*1000;
    run('UPDATE heroes SET body=?,updated=? WHERE uid=? AND slot=?',json_encode($hero),$now,$uid,$slot);
    run('UPDATE accounts SET shared=?,revision=revision+1,until=?,receipt=? WHERE uid=?',json_encode($shared),$now+45,$receipt,$uid);
    $db->exec('COMMIT'); reply(['revision'=>$revision+1]);
}

$origin=$_SERVER['HTTP_ORIGIN']??'';
if ($origin!=='') {
    if (!in_array($origin,['https://agilancer.github.io','https://velscour.com','https://www.velscour.com'],true))
        fail(403,'Unsupported origin.');
    header('Access-Control-Allow-Origin: '.$origin);
    header('Access-Control-Allow-Credentials: true');
}
if ($_SERVER['REQUEST_METHOD']==='GET') reply(['service'=>'Velscour 2','version'=>4]);
if ($_SERVER['REQUEST_METHOD']!=='POST') fail(405,'POST required.');
if (($_SERVER['CONTENT_LENGTH']??0)>8500000) fail(413,'Request too large.');
$raw=file_get_contents('php://input',false,null,0,8500001);
if (strlen($raw)>8500000) fail(413,'Request too large.');
$m=json_decode($raw,true,60);
if (!is_array($m) || !is_string($m['action']??null)) fail(400,'Invalid request.');
$action=$m['action'];
$code=$m['code']??'';
if ($action!=='backup' && strlen($raw)>1650000) fail(413,'Request too large.');
$player=in_array($action,['login','register','reset','resume','verify','request','logout','roster','download','backup','start','save','rename','release'],true);
if (!$player && $action!=='list' && (!is_string($code)||!preg_match('/^[A-HJ-NP-Z2-9]{8}$/D',$code))) fail(400,'Enter the eight-character party code.');
try {
    umask(0077);
    $root=realpath($_SERVER['DOCUMENT_ROOT']);
    if (!$root || $root==='/') throw new RuntimeException();
    $storage=dirname($root).'/.velscour-private';
    if (is_link($storage) || (!is_dir($storage) && !mkdir($storage,0700) && !is_dir($storage))) throw new RuntimeException();
    if (str_starts_with(realpath($storage).'/', $root.'/')) throw new RuntimeException();
    $db=new PDO('sqlite:'.$storage.'/parties.sqlite',null,null,[
        PDO::ATTR_TIMEOUT=>3,PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC]);
    $db->exec('PRAGMA foreign_keys=ON');
    if ((int)$db->query('PRAGMA user_version')->fetchColumn()===0) {
        $db->exec("BEGIN IMMEDIATE;
          CREATE TABLE IF NOT EXISTS games(code TEXT PRIMARY KEY,owner TEXT,pin TEXT,listed INTEGER,locked INTEGER DEFAULT 0,
            playing INTEGER DEFAULT 0,size INTEGER DEFAULT 1,touched INTEGER);
          CREATE INDEX IF NOT EXISTS games_expiry ON games(touched);
          CREATE TABLE IF NOT EXISTS limits(bucket TEXT PRIMARY KEY,hits INTEGER,expires INTEGER);
          CREATE TABLE IF NOT EXISTS pipes(id TEXT PRIMARY KEY,room TEXT REFERENCES games(code) ON DELETE CASCADE,up TEXT,down TEXT DEFAULT '',touched INTEGER);
          CREATE INDEX IF NOT EXISTS pipes_room ON pipes(room,touched);
          PRAGMA user_version=1; COMMIT;");
    }
    if ((int)$db->query('PRAGMA user_version')->fetchColumn()===1) {
        $db->exec("BEGIN IMMEDIATE;
          CREATE TABLE IF NOT EXISTS settings(id INTEGER PRIMARY KEY,seed TEXT);
          CREATE TABLE IF NOT EXISTS challenges(uid TEXT PRIMARY KEY,challenge TEXT UNIQUE,pin TEXT,expires INTEGER,tries INTEGER);
          CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY,uid TEXT,expires INTEGER);
          CREATE TABLE IF NOT EXISTS accounts(uid TEXT PRIMARY KEY,revision INTEGER DEFAULT 0,shared TEXT,backup TEXT,backed INTEGER DEFAULT 0,
            lease TEXT,until INTEGER DEFAULT 0,active TEXT,receipt TEXT);
          CREATE TABLE IF NOT EXISTS heroes(uid TEXT,slot TEXT,body TEXT,updated INTEGER,PRIMARY KEY(uid,slot));
          PRAGMA user_version=2;");
        run('INSERT OR IGNORE INTO settings VALUES(1,?)',secret());
        $db->exec('COMMIT');
    }
    // Additive upgrade. Existing email identities, seed and all saves stay in place.
    if ((int)$db->query('PRAGMA user_version')->fetchColumn()===2) {
        $db->exec("BEGIN IMMEDIATE;
          CREATE TABLE IF NOT EXISTS credentials(uid TEXT PRIMARY KEY REFERENCES accounts(uid),username TEXT UNIQUE COLLATE NOCASE,password TEXT NOT NULL);
          CREATE TABLE IF NOT EXISTS setups(uid TEXT PRIMARY KEY REFERENCES accounts(uid),proof TEXT UNIQUE,expires INTEGER);
          CREATE TABLE IF NOT EXISTS devices(id TEXT PRIMARY KEY,uid TEXT REFERENCES credentials(uid),digest TEXT,expires INTEGER);
          CREATE TABLE IF NOT EXISTS device_sessions(sid TEXT PRIMARY KEY REFERENCES sessions(id) ON DELETE CASCADE,
            device TEXT REFERENCES devices(id) ON DELETE CASCADE);
          CREATE INDEX IF NOT EXISTS device_links ON device_sessions(device);
          CREATE INDEX IF NOT EXISTS login_devices ON devices(uid);
          CREATE INDEX IF NOT EXISTS login_sessions ON sessions(uid);
          PRAGMA user_version=3; COMMIT;");
    }
    $now=time();
    // Deferred cleanup also runs when a host vanishes or nobody creates a room.
    if ($action==='create' || random_int(1,500)===1) {
        run('DELETE FROM games WHERE touched<?',$now-45);
        run('DELETE FROM limits WHERE expires<?',$now);
        run('DELETE FROM sessions WHERE expires<?',$now);
        run('DELETE FROM challenges WHERE expires<?',$now);
        run('DELETE FROM setups WHERE expires<?',$now);
        run('DELETE FROM devices WHERE expires<?',$now);
    }
    if ($player || $action==='create' || $action==='join') playerAPI($action,$m,$raw);
    if ($action==='list') {
        $rooms=run("SELECT code,size,playing,(pin <> '') AS secured FROM games WHERE listed=1 AND locked=0 AND size<8 AND touched>? ORDER BY touched DESC LIMIT 48",$now-45)->fetchAll();
        reply(['rooms'=>$rooms]);
    }
    if ($action==='create'||$action==='join') {
        $bucket=hash('sha256',$_SERVER['REMOTE_ADDR'].'/'.intdiv($now,60).'/'.$action);
        run('INSERT INTO limits VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET hits=hits+1',$bucket,$now+120);
        if (run('SELECT hits FROM limits WHERE bucket=?',$bucket)->fetchColumn()>($action==='create'?12:48))
            fail(429,'Please wait a minute before trying again.');
        $password=$m['password']??'';
        if (!is_string($password)||strlen($password)>256) fail(400,'Invalid password.');
        // Bound the bcrypt input including when a party uses non-ASCII text.
        $pass=hash('sha256',$password);
        if ($action==='create') {
            $pin=$password===''?'':password_hash($pass,PASSWORD_BCRYPT,['cost'=>11]);
            $owner=secret();
            $insert=run('INSERT OR IGNORE INTO games(code,owner,pin,listed,touched) SELECT ?,?,?,?,? WHERE (SELECT COUNT(*) FROM games)<256',
                $code,$owner,$pin,(int)!empty($m['listed']),$now);
            if (!$insert->rowCount()) fail(409,'Couldn’t open a room. Try again.');
            reply(['owner'=>$owner]);
        }
    }
    $room=run('SELECT * FROM games WHERE code=? AND touched>?',$code,$now-45)->fetch();
    if (!$room) fail(404,'This room has closed. Check the code or choose another party.');
    if ($action==='join') {
        if ($room['locked']) fail(409,'The host closed the party to new players.');
        if ($room['size']>=8) fail(409,'The party is full.');
        if ($room['pin']!=='' && !password_verify($pass,$room['pin'])) fail(403,$password===''?'Enter the party password.':'Incorrect party password.');
        $id=secret();
        reply(['id'=>$id,'proof'=>ticket($room['owner'],$id)]);
    }
    if ($action==='pipe') {
        $id=$m['id']??'';
        if (!key48($id)||!is_string($m['proof']??null)||!hash_equals(ticket($room['owner'],$id),$m['proof'])) fail(403,'Invalid seat.');
        if (!empty($m['end'])) {
            run('DELETE FROM pipes WHERE id=? AND room=?',$id,$code);
            reply([]);
        }
        if (!is_string($m['data']??null)||strlen($m['data'])>8192) fail(400,'Invalid controls.');
        $db->exec('BEGIN IMMEDIATE');
        $written=run('INSERT INTO pipes(id,room,up,touched)
          SELECT ?,?,?,? WHERE EXISTS(SELECT 1 FROM pipes WHERE id=?) OR
          (SELECT COUNT(*) FROM pipes WHERE room=? AND touched>?)<9
          ON CONFLICT(id) DO UPDATE SET up=excluded.up,touched=excluded.touched',
          $id,$code,$m['data'],$now,$id,$code,$now-15)->rowCount();
        $data=run('SELECT down FROM pipes WHERE id=? AND room=?',$id,$code)->fetchColumn();
        $db->exec('COMMIT');
        if (!$written) fail(409,'The relay is full.');
        reply(['data'=>$data]);
    }
    if (!key48($m['owner']??null)||!hash_equals($room['owner'],$m['owner'])) fail(403,'Only the host can manage the party.');
    if ($action==='close') {
        run('DELETE FROM games WHERE code=? AND owner=?',$code,$room['owner']);
        reply([]);
    }
    if ($action!=='sync'||!is_int($m['size']??null)||$m['size']<1||$m['size']>8||!is_array($m['pipes']??null)||count($m['pipes'])>9)
        fail(400,'Invalid room update.');
    foreach ($m['pipes'] as $p) {
        if (!key48($p['id']??null)||!is_string($p['data']??null)||strlen($p['data'])>180000) fail(400,'Invalid frame.');
    }
    $db->exec('BEGIN IMMEDIATE');
    $locked=(int)!empty($m['locked']); $listed=(int)!empty($m['listed']); $playing=(int)!empty($m['playing']);
    if ($now-$room['touched']>=4||$room['size']!==$m['size']||$room['locked']!==$locked||$room['listed']!==$listed||$room['playing']!==$playing) {
        run('UPDATE games SET size=?,locked=?,listed=?,playing=?,touched=? WHERE code=? AND owner=?',$m['size'],$locked,$listed,$playing,$now,$code,$room['owner']);
        run('DELETE FROM pipes WHERE room=? AND touched<?',$code,$now-25);
    }
    foreach ($m['pipes'] as $p) run('UPDATE pipes SET down=? WHERE id=? AND room=?',$p['data'],$p['id'],$code);
    $pipes=run('SELECT id,up AS data FROM pipes WHERE room=? AND touched>? LIMIT 9',$code,$now-15)->fetchAll();
    $db->exec('COMMIT');
    reply(['pipes'=>$pipes]);
} catch (Throwable $e) {
    fail(503,'The party service is busy. Please try again.');
}
