// ══════════════════════════════════════════════════════════════════════
//  data.js  — Challenge Lab: Progressive Unlock System
//  Each challenge has an id and unlocks[] — the ids it unlocks on complete
// ══════════════════════════════════════════════════════════════════════

const PATHS = [
  { id: 'basics',     label: '🐣 Basics',      color: '#05f58c' },
  { id: 'files',      label: '📁 Files',        color: '#00e5ff' },
  { id: 'perms',      label: '🔐 Permissions',  color: '#ffc400' },
  { id: 'users',      label: '👤 Users',         color: '#b06cff' },
  { id: 'processes',  label: '⚙️ Processes',    color: '#ff7043' },
  { id: 'networking', label: '🌐 Networking',   color: '#ff4da6' },
  { id: 'scripting',  label: '📜 Scripting',    color: '#ffc400' },
  { id: 'security',   label: '🛡️ Security',     color: '#ff334d' },
];

const CHAPTERS = [
  // ══════════════════════════════════════════════
  {
    id: 'ch-basics',
    path: 'basics',
    num: 'CH 01',
    title: 'Getting Started',
    challenges: [
      {
        id: 'c001',
        name: 'Your First Terminal',
        icon: '💻',
        diff: 'easy',
        xp: 50,
        unlocks: ['c002'],
        desc: 'Learn the very first commands every Linux user needs.',
        tasks: [
          {
            q: 'What command prints your current username?',
            hint: 'A simple single word — "who am I?"',
            context: `$ _______
john`,
            answer: 'whoami',
            alts: [],
          },
          {
            q: 'What command shows the current date and time?',
            hint: 'Think of the most obvious word for this.',
            context: `$ ____
Fri Mar 20 14:32:01 UTC 2026`,
            answer: 'date',
            alts: [],
          },
          {
            q: 'What command shows how long the system has been running?',
            hint: 'How long has the system been "up"?',
            context: `$ ______
14:32:01 up 3 days, 2:14, 1 user, load average: 0.01`,
            answer: 'uptime',
            alts: [],
          },
          {
            q: 'What command clears the terminal screen?',
            hint: 'You want a clean / clear screen.',
            context: `# Screen becomes empty after this command`,
            answer: 'clear',
            alts: ['reset'],
          },
        ]
      },
      {
        id: 'c002',
        name: 'Kernel & Help',
        icon: '🔧',
        diff: 'easy',
        xp: 60,
        unlocks: ['c003'],
        desc: 'Get system info and learn how to get help on any command.',
        tasks: [
          {
            q: 'What flag does uname need to show ALL system info?',
            hint: 'A single letter — the "all" flag.',
            context: `$ uname ___
Linux kali 5.15.0 #1 SMP x86_64 GNU/Linux`,
            answer: 'uname -a',
            alts: ['-a'],
          },
          {
            q: 'What command searches manual pages by keyword?',
            hint: 'It is "appropriate" for finding relevant commands.',
            context: `$ _______ network
ip (8)               - show / manipulate routing, network...
ifconfig (8)         - configure a network interface`,
            answer: 'apropos',
            alts: ['man -k'],
          },
          {
            q: 'What flag shows quick usage help for any command?',
            hint: 'Two dashes then the word "help".',
            context: `$ ls ______
Usage: ls [OPTION]... [FILE]...
  -a  do not ignore entries starting with .`,
            answer: '--help',
            alts: ['-h'],
          },
          {
            q: 'What command opens the full manual page for ls?',
            hint: 'The "manual" command.',
            context: `$ ___ ls
LS(1)              User Commands             LS(1)
NAME
       ls - list directory contents`,
            answer: 'man ls',
            alts: ['man'],
          },
        ]
      },
      {
        id: 'c003',
        name: 'Command History',
        icon: '📋',
        diff: 'easy',
        xp: 60,
        unlocks: ['c004', 'c101'],
        desc: 'Navigate and reuse your command history like a pro.',
        tasks: [
          {
            q: 'What command shows your full command history?',
            hint: 'Past commands are your "history".',
            context: `$ _______
  482  ls -la
  483  cd /var/log
  484  cat auth.log`,
            answer: 'history',
            alts: [],
          },
          {
            q: 'What shortcut re-runs the very last command?',
            hint: 'Two exclamation marks.',
            context: `$ !!
# Runs your previous command again`,
            answer: '!!',
            alts: [],
          },
          {
            q: 'What keyboard shortcut reverse-searches your history?',
            hint: 'Ctrl + the letter R.',
            context: `(reverse-i-search)\`ssh\': ssh user@server`,
            answer: 'Ctrl+R',
            alts: ['ctrl+r', 'ctrl r'],
          },
        ]
      },
    ]
  },

  // ══════════════════════════════════════════════
  {
    id: 'ch-nav',
    path: 'files',
    num: 'CH 02',
    title: 'File Navigation',
    challenges: [
      {
        id: 'c004',
        name: 'Where Am I?',
        icon: '📍',
        diff: 'easy',
        xp: 70,
        unlocks: ['c005'],
        desc: 'Navigate the Linux filesystem with confidence.',
        tasks: [
          {
            q: 'What command prints your current working directory?',
            hint: '"Print Working Directory".',
            context: `$ ___
/home/alice/documents`,
            answer: 'pwd',
            alts: [],
          },
          {
            q: 'What command lists directory contents?',
            hint: 'Two letters — "list".',
            context: `$ __
Desktop  Documents  Downloads  Music`,
            answer: 'ls',
            alts: [],
          },
          {
            q: 'What flag makes ls show hidden files AND full details?',
            hint: '-l for long, -a for all. Combine them.',
            context: `$ ls ___
total 32
drwxr-xr-x 2 alice alice 4096 .
drwxr-xr-x 8 alice alice 4096 ..
-rw-r--r-- 1 alice alice  220 .bash_history`,
            answer: 'ls -la',
            alts: ['ls -al', '-la', '-al'],
          },
          {
            q: 'How do you go up one directory level?',
            hint: 'Two dots mean "parent directory".',
            context: `$ cd __
# Goes up one level`,
            answer: 'cd ..',
            alts: ['..'],
          },
          {
            q: 'How do you go to your home directory?',
            hint: 'The tilde ~ means home. Or just cd with no args.',
            context: `$ cd ~
# or simply
$ cd`,
            answer: 'cd ~',
            alts: ['cd', '~'],
          },
        ]
      },
      {
        id: 'c005',
        name: 'The Directory Tree',
        icon: '🌳',
        diff: 'easy',
        xp: 80,
        unlocks: ['c006'],
        desc: 'Learn the Linux Filesystem Hierarchy Standard (FHS).',
        tasks: [
          {
            q: 'What directory contains system configuration files?',
            hint: 'Three letters. Configuration files "et cetera".',
            context: `/______/ contains nginx.conf, ssh/sshd_config, fstab...`,
            answer: '/etc',
            alts: ['etc'],
          },
          {
            q: 'What directory are user home folders stored in?',
            hint: 'Not /root — the general one for regular users.',
            context: `/______/alice
/______/bob
/______/charlie`,
            answer: '/home',
            alts: ['home'],
          },
          {
            q: 'Where are logs stored on Linux?',
            hint: '/var contains variable data. Logs are under it.',
            context: `$ ls /var/___/
auth.log  syslog  kern.log  dpkg.log`,
            answer: '/var/log',
            alts: ['var/log'],
          },
          {
            q: 'What directory contains temporary files cleared on reboot?',
            hint: 'Three letters — temporary.',
            context: `$ ls /___/
tmpXYZ123  session_abc  .X11-unix`,
            answer: '/tmp',
            alts: ['tmp'],
          },
          {
            q: 'What command shows a visual tree of the directory structure?',
            hint: 'The command is named after what it shows.',
            context: `$ ____
.
├── etc
│   └── nginx
└── home
    └── alice`,
            answer: 'tree',
            alts: [],
          },
        ]
      },
    ]
  },

  // ══════════════════════════════════════════════
  {
    id: 'ch-files',
    path: 'files',
    num: 'CH 03',
    title: 'File Operations',
    challenges: [
      {
        id: 'c006',
        name: 'Create & Delete',
        icon: '✏️',
        diff: 'easy',
        xp: 80,
        unlocks: ['c007'],
        desc: 'Create, copy, move and delete files and directories.',
        tasks: [
          {
            q: 'What command creates an empty file?',
            hint: 'Like a gentle "touch" on the file.',
            context: `$ _____ notes.txt
$ ls
notes.txt`,
            answer: 'touch',
            alts: ['touch notes.txt'],
          },
          {
            q: 'What command creates a new directory?',
            hint: '"Make Directory".',
            context: `$ _____ projects
$ ls -la
drwxr-xr-x 2 user user 4096 projects`,
            answer: 'mkdir',
            alts: ['mkdir projects'],
          },
          {
            q: 'What flag lets mkdir create nested directories like a/b/c in one go?',
            hint: 'Think "parent" directories.',
            context: `$ mkdir ___ a/b/c/d
# Creates all missing parent dirs`,
            answer: '-p',
            alts: ['mkdir -p'],
          },
          {
            q: 'What command copies a file?',
            hint: '"Copy" — just the two-letter abbreviation.',
            context: `$ __ file.txt backup.txt`,
            answer: 'cp',
            alts: [],
          },
          {
            q: 'What command moves OR renames a file?',
            hint: '"Move" — two letters.',
            context: `$ __ old.txt new.txt   # rename
$ __ file.txt /tmp/    # move`,
            answer: 'mv',
            alts: [],
          },
          {
            q: 'What command deletes a file?',
            hint: '"Remove" — two letters.',
            context: `$ __ unwanted.txt`,
            answer: 'rm',
            alts: [],
          },
          {
            q: 'What flags force-delete a directory and all its contents?',
            hint: '-r recursive, -f force. Both together.',
            context: `$ rm ___ olddir/
# ⚠ WARNING: no recovery!`,
            answer: '-rf',
            alts: ['rm -rf', '-fr'],
          },
        ]
      },
      {
        id: 'c007',
        name: 'Finding Files',
        icon: '🔍',
        diff: 'easy',
        xp: 90,
        unlocks: ['c008'],
        desc: 'Master the find command and locate files anywhere.',
        tasks: [
          {
            q: 'What command finds files by name on the filesystem?',
            hint: 'Four letters — to "find" something.',
            context: `$ ____ / -name "flag.txt"
/var/www/.flag.txt`,
            answer: 'find',
            alts: [],
          },
          {
            q: 'What flag does find use to match by name?',
            hint: 'N for Name.',
            context: `$ find . ______ "*.log"
./access.log
./error.log`,
            answer: '-name',
            alts: [],
          },
          {
            q: 'What find flag makes the name search case-insensitive?',
            hint: 'Like -name but with an "i" in front.',
            context: `$ find . ______ "*.TXT"
# Matches .txt AND .TXT AND .Txt`,
            answer: '-iname',
            alts: [],
          },
          {
            q: 'What find flag finds only files (not directories)?',
            hint: '-type and then the letter for file.',
            context: `$ find . -type _
# Returns only regular files`,
            answer: '-type f',
            alts: ['f'],
          },
          {
            q: 'What command finds files larger than 10MB using find?',
            hint: '-size then +10M',
            context: `$ find . ________ +10M
./bigfile.iso
./database.sql`,
            answer: '-size +10M',
            alts: ['-size'],
          },
        ]
      },
      {
        id: 'c008',
        name: 'Read & Search Files',
        icon: '📖',
        diff: 'easy',
        xp: 90,
        unlocks: ['c009', 'c201'],
        desc: 'View file contents and search patterns with grep.',
        tasks: [
          {
            q: 'What command prints the entire contents of a file?',
            hint: 'Con"cat"enate — short form.',
            context: `$ ___ /etc/hostname
kali`,
            answer: 'cat',
            alts: [],
          },
          {
            q: 'What command shows only the last 10 lines of a file?',
            hint: 'The opposite of head.',
            context: `$ ____ /var/log/syslog
Mar 20 14:32:01 kali systemd[1]: Started...`,
            answer: 'tail',
            alts: [],
          },
          {
            q: 'What flag makes tail follow a log file in real-time?',
            hint: 'F for Follow.',
            context: `$ tail __ /var/log/auth.log
# New lines appear as they are written`,
            answer: '-f',
            alts: ['tail -f'],
          },
          {
            q: 'What command searches for a pattern inside files?',
            hint: '"Global Regular Expression Print".',
            context: `$ ____ "error" /var/log/syslog
Mar 20 14:00:01 kali kernel: error loading module`,
            answer: 'grep',
            alts: [],
          },
          {
            q: 'What grep flag makes the search case-insensitive?',
            hint: 'I for Insensitive.',
            context: `$ grep __ "error" log.txt
# Matches ERROR, error, Error`,
            answer: '-i',
            alts: ['grep -i'],
          },
          {
            q: 'What grep flag searches recursively through all subdirectories?',
            hint: 'R for Recursive.',
            context: `$ grep __ "TODO" ./src/
./src/main.c:42:// TODO: fix this`,
            answer: '-r',
            alts: ['grep -r'],
          },
        ]
      },
    ]
  },

  // ══════════════════════════════════════════════
  {
    id: 'ch-perms',
    path: 'perms',
    num: 'CH 04',
    title: 'Permissions',
    challenges: [
      {
        id: 'c009',
        name: 'Reading Permissions',
        icon: '👁️',
        diff: 'medium',
        xp: 100,
        unlocks: ['c010'],
        desc: 'Decode Linux file permission strings.',
        tasks: [
          {
            q: 'In -rwxr-xr--, what permission does the OWNER have?',
            hint: 'Owner is the first set of 3 chars after the file type.',
            context: `$ ls -l file.sh
-rwxr-xr-- 1 alice devs 1024 file.sh
 ^^^  (owner)`,
            answer: 'rwx',
            alts: ['read write execute', '7'],
          },
          {
            q: 'In octal, what number represents rwx (read+write+execute)?',
            hint: 'r=4, w=2, x=1. Add them together.',
            context: `r = 4
w = 2
x = 1
rwx = ?`,
            answer: '7',
            alts: ['4+2+1'],
          },
          {
            q: 'What octal value represents rw-r--r-- (644)?',
            hint: 'Owner rw-=6, group r--=4, others r--=4.',
            context: `rw-  = 4+2+0 = 6
r--  = 4+0+0 = 4
r--  = 4+0+0 = 4
Result: ___`,
            answer: '644',
            alts: [],
          },
          {
            q: 'What command changes file permissions?',
            hint: '"Change Mode".',
            context: `$ _____ 755 script.sh`,
            answer: 'chmod',
            alts: [],
          },
        ]
      },
      {
        id: 'c010',
        name: 'chmod in Practice',
        icon: '🔑',
        diff: 'medium',
        xp: 110,
        unlocks: ['c011'],
        desc: 'Apply permissions correctly in real scenarios.',
        tasks: [
          {
            q: 'What chmod command makes a script executable for everyone?',
            hint: '+x adds execute. a means all (or just use +x).',
            context: `$ chmod ___ deploy.sh
$ ls -l deploy.sh
-rwxr-xr-x 1 alice devs deploy.sh`,
            answer: 'chmod +x',
            alts: ['+x', 'chmod a+x', 'chmod 755'],
          },
          {
            q: 'What chmod value sets rw------- (owner read+write only)?',
            hint: 'Owner rw-=6, group ---=0, others ---=0.',
            context: `$ chmod ___ ~/.ssh/id_rsa
# Private key — only owner can read/write`,
            answer: '600',
            alts: ['chmod 600'],
          },
          {
            q: 'What chmod value sets rwxr-xr-x (standard executable)?',
            hint: 'Owner rwx=7, group r-x=5, others r-x=5.',
            context: `$ chmod ___ /usr/local/bin/mytool`,
            answer: '755',
            alts: ['chmod 755'],
          },
          {
            q: 'What flag applies chmod recursively to a directory tree?',
            hint: 'Capital R for Recursive.',
            context: `$ chmod _R_ 755 /var/www/
# Sets all files and subdirs`,
            answer: '-R',
            alts: ['chmod -R'],
          },
          {
            q: 'What command changes the owner of a file?',
            hint: '"Change Owner".',
            context: `$ _____ alice:devs project/`,
            answer: 'chown',
            alts: [],
          },
        ]
      },
      {
        id: 'c011',
        name: 'SUID & Special Bits',
        icon: '⚠️',
        diff: 'hard',
        xp: 150,
        unlocks: ['c012', 'c301'],
        desc: 'Understand dangerous special permission bits used in privilege escalation.',
        tasks: [
          {
            q: 'What special bit makes a program run as its OWNER (not the caller)?',
            hint: 'Set User ID.',
            context: `$ ls -l /usr/bin/passwd
-rwsr-xr-x 1 root root 59976 /usr/bin/passwd
    ^ this "s" = SUID`,
            answer: 'SUID',
            alts: ['suid', 'setuid', 'set user id'],
          },
          {
            q: 'What find command locates all SUID binaries on the system?',
            hint: 'find / with -perm and the 4000 octal value.',
            context: `$ find / __________ 2>/dev/null
/usr/bin/sudo
/usr/bin/vim.basic
/usr/bin/passwd`,
            answer: 'find / -perm -4000',
            alts: ['-perm -4000', 'find / -perm -4000 2>/dev/null'],
          },
          {
            q: 'What command adds the SUID bit to a binary?',
            hint: 'chmod u+s (set user s bit).',
            context: `$ chmod ____ /usr/bin/myprog
$ ls -l /usr/bin/myprog
-rwsr-xr-x 1 root root myprog`,
            answer: 'chmod u+s',
            alts: ['u+s', 'chmod 4755'],
          },
          {
            q: 'What is the sticky bit command for /tmp (only owners can delete their files)?',
            hint: 'chmod +t adds the sticky bit.',
            context: `$ chmod __ /tmp
$ ls -ld /tmp
drwxrwxrwt  (the t at end = sticky bit)`,
            answer: 'chmod +t',
            alts: ['+t', 'chmod 1777'],
          },
        ]
      },
    ]
  },

  // ══════════════════════════════════════════════
  {
    id: 'ch-users',
    path: 'users',
    num: 'CH 05',
    title: 'Users & Groups',
    challenges: [
      {
        id: 'c012',
        name: 'User Enumeration',
        icon: '👤',
        diff: 'medium',
        xp: 110,
        unlocks: ['c013'],
        desc: 'Enumerate and understand system users.',
        tasks: [
          {
            q: 'What command shows your current user ID and group memberships?',
            hint: 'Two letters — identity.',
            context: `$ __
uid=1000(alice) gid=1000(alice) groups=1000(alice),27(sudo),998(docker)`,
            answer: 'id',
            alts: [],
          },
          {
            q: 'What file contains all user accounts on Linux?',
            hint: 'It\'s in /etc/ and has "passwd" in the name.',
            context: `$ cat _____________
root:x:0:0:root:/root:/bin/bash
alice:x:1000:1000::/home/alice:/bin/bash`,
            answer: '/etc/passwd',
            alts: ['cat /etc/passwd', '/etc/passwd'],
          },
          {
            q: 'What file stores hashed passwords (root only)?',
            hint: 'Like a "shadow" of /etc/passwd.',
            context: `$ sudo cat /etc/______
root:$6$xyz$HASH:19000:0:99999:::`,
            answer: '/etc/shadow',
            alts: ['etc/shadow', '/etc/shadow'],
          },
          {
            q: 'What command shows who is currently logged in?',
            hint: 'One word — "who is logged in?"',
            context: `$ ___
alice    pts/0   2026-03-20 14:00`,
            answer: 'who',
            alts: ['w'],
          },
          {
            q: 'What command shows recent login history?',
            hint: '"Last" time someone logged in.',
            context: `$ ____
alice    pts/0  192.168.1.50   Fri Mar 20 14:00
root     tty1                  Fri Mar 20 09:00`,
            answer: 'last',
            alts: [],
          },
        ]
      },
      {
        id: 'c013',
        name: 'User Management',
        icon: '🔧',
        diff: 'medium',
        xp: 120,
        unlocks: ['c014'],
        desc: 'Create, modify and delete system users.',
        tasks: [
          {
            q: 'What command creates a new user with a home directory?',
            hint: '"useradd" with the -m flag for home.',
            context: `$ useradd __ -s /bin/bash newuser
$ ls /home/
newuser/`,
            answer: 'useradd -m',
            alts: ['-m', 'useradd'],
          },
          {
            q: 'What command sets or changes a user\'s password?',
            hint: 'Pass...word.',
            context: `$ ______ alice
New password:
Retype new password:
passwd: password updated successfully`,
            answer: 'passwd',
            alts: [],
          },
          {
            q: 'What usermod flag APPENDS a user to a group without removing existing groups?',
            hint: '-a for append (ALWAYS use with -G).',
            context: `$ usermod __ -G docker alice
# -a = append (without -a, it REPLACES groups!)`,
            answer: '-aG',
            alts: ['-a', 'usermod -aG'],
          },
          {
            q: 'What command deletes a user AND their home directory?',
            hint: 'userdel with -r flag.',
            context: `$ userdel __ olduser
# Removes /home/olduser too`,
            answer: 'userdel -r',
            alts: ['-r'],
          },
        ]
      },
      {
        id: 'c014',
        name: 'sudo & Privilege',
        icon: '👑',
        diff: 'medium',
        xp: 130,
        unlocks: ['c015', 'c401'],
        desc: 'Master sudo for privilege escalation.',
        tasks: [
          {
            q: 'What command lists what sudo permissions YOU have?',
            hint: 'sudo with -l to list.',
            context: `$ sudo ___
User alice may run the following commands:
    (ALL : ALL) ALL`,
            answer: 'sudo -l',
            alts: ['-l'],
          },
          {
            q: 'What sudo flag gives you an interactive root LOGIN shell?',
            hint: '-i for interactive / init login.',
            context: `$ sudo __
root@kali:~# whoami
root`,
            answer: 'sudo -i',
            alts: ['-i'],
          },
          {
            q: 'What command safely edits the sudoers file?',
            hint: 'vi + sudo = visudo. NEVER edit /etc/sudoers directly.',
            context: `$ ______
# Opens /etc/sudoers with syntax checking`,
            answer: 'visudo',
            alts: ['sudo visudo'],
          },
          {
            q: 'What sudoers entry gives alice full root access with no password?',
            hint: 'NOPASSWD means no password needed.',
            context: `# In /etc/sudoers:
alice ALL=(ALL) _________: ALL`,
            answer: 'NOPASSWD',
            alts: ['nopasswd'],
          },
        ]
      },
    ]
  },

  // ══════════════════════════════════════════════
  {
    id: 'ch-processes',
    path: 'processes',
    num: 'CH 06',
    title: 'Process Control',
    challenges: [
      {
        id: 'c015',
        name: 'Viewing Processes',
        icon: '⚙️',
        diff: 'medium',
        xp: 110,
        unlocks: ['c016'],
        desc: 'List, inspect and monitor running processes.',
        tasks: [
          {
            q: 'What command shows ALL running processes for ALL users?',
            hint: 'ps with aux flags (BSD style).',
            context: `$ ps ___
USER       PID %CPU %MEM COMMAND
root         1  0.0  0.1 /sbin/init
alice     1337  0.5  1.2 python3 app.py`,
            answer: 'ps aux',
            alts: ['aux', 'ps -ef'],
          },
          {
            q: 'What command shows an interactive real-time process viewer?',
            hint: 'Like watching processes from the "top".',
            context: `# Interactive display, updates live
# Press q to quit`,
            answer: 'top',
            alts: ['htop'],
          },
          {
            q: 'What command finds the PID of a process by name?',
            hint: '"pgrep" — process grep.',
            context: `$ _____ nginx
1234
5678`,
            answer: 'pgrep',
            alts: ['pgrep nginx'],
          },
          {
            q: 'What command lists all processes using port 80?',
            hint: 'lsof -i :[port]',
            context: `$ lsof ___:80
COMMAND  PID   USER   FD   TYPE
nginx   1234   root   6u  IPv4`,
            answer: 'lsof -i :80',
            alts: ['-i :80', 'lsof -i'],
          },
        ]
      },
      {
        id: 'c016',
        name: 'Signals & Kill',
        icon: '💀',
        diff: 'medium',
        xp: 120,
        unlocks: ['c017'],
        desc: 'Send signals to processes and control their lifecycle.',
        tasks: [
          {
            q: 'What command sends SIGTERM (graceful stop) to PID 1234?',
            hint: 'kill [pid] — no flag needed for SIGTERM.',
            context: `$ _____ 1234
# Process receives SIGTERM and shuts down gracefully`,
            answer: 'kill 1234',
            alts: ['kill'],
          },
          {
            q: 'What signal number FORCE kills a process (cannot be ignored)?',
            hint: 'SIGKILL is signal number 9.',
            context: `$ kill ___ 1234
# Process is immediately terminated, no cleanup`,
            answer: '-9',
            alts: ['9', 'kill -9', 'SIGKILL'],
          },
          {
            q: 'What command kills all processes named "apache2"?',
            hint: '"kill all" as one word.',
            context: `$ _______ apache2
# Kills every process named apache2`,
            answer: 'killall apache2',
            alts: ['killall', 'pkill apache2'],
          },
          {
            q: 'What keyboard shortcut kills the currently running foreground process?',
            hint: 'Ctrl + C.',
            context: `# While a command is running:
^C
# Process is terminated`,
            answer: 'Ctrl+C',
            alts: ['ctrl+c', 'ctrl c', '^C'],
          },
        ]
      },
      {
        id: 'c017',
        name: 'Background Jobs & tmux',
        icon: '🖥️',
        diff: 'hard',
        xp: 140,
        unlocks: ['c501'],
        desc: 'Run jobs in background and use persistent sessions.',
        tasks: [
          {
            q: 'What symbol at the end of a command runs it in the background?',
            hint: 'Ampersand.',
            context: `$ python3 server.py _
[1] 4321
$   (prompt returns immediately)`,
            answer: '&',
            alts: [],
          },
          {
            q: 'What command lists current background jobs?',
            hint: '"jobs" — lists your shell jobs.',
            context: `$ ____
[1]+  Running    python3 server.py &
[2]-  Stopped    vim notes.txt`,
            answer: 'jobs',
            alts: [],
          },
          {
            q: 'What command brings background job #1 to the foreground?',
            hint: '"fg" for foreground, %1 for job 1.',
            context: `$ __ %1
python3 server.py  (now in foreground)`,
            answer: 'fg %1',
            alts: ['fg', 'fg %1'],
          },
          {
            q: 'What command creates a new named tmux session called "dev"?',
            hint: 'tmux new -s [name]',
            context: `$ tmux ___ -s dev
# New session, survives terminal close`,
            answer: 'tmux new -s dev',
            alts: ['tmux new', 'new -s dev'],
          },
          {
            q: 'What tmux key detaches from the current session?',
            hint: 'Ctrl+B then d.',
            context: `# Inside tmux:
Ctrl+B then ___
[detached (from session dev)]`,
            answer: 'Ctrl+B d',
            alts: ['d', 'ctrl+b d'],
          },
        ]
      },
    ]
  },

  // ══════════════════════════════════════════════
  {
    id: 'ch-net',
    path: 'networking',
    num: 'CH 07',
    title: 'Networking',
    challenges: [
      {
        id: 'c101',
        name: 'Network Basics',
        icon: '🌐',
        diff: 'medium',
        xp: 110,
        unlocks: ['c102'],
        desc: 'Check interfaces, IPs and connectivity.',
        tasks: [
          {
            q: 'What command shows all network interfaces and IPs?',
            hint: '"ip addr" — the modern replacement for ifconfig.',
            context: `$ ip ____
2: eth0: <BROADCAST,MULTICAST,UP>
    inet 192.168.1.50/24`,
            answer: 'ip addr',
            alts: ['ip a', 'ifconfig'],
          },
          {
            q: 'What command tests if a host is reachable?',
            hint: 'Like a sonar ping.',
            context: `$ _____ -c 4 google.com
PING google.com: 56 bytes, 64 bytes, icmp_seq=1 ttl=115`,
            answer: 'ping',
            alts: ['ping -c 4'],
          },
          {
            q: 'What command lists all listening TCP/UDP ports with processes?',
            hint: 'ss -tulnp — the modern replacement for netstat.',
            context: `$ ss ______
Proto  Local Address   PID/Program
tcp    0.0.0.0:22     1234/sshd
tcp    0.0.0.0:80     5678/nginx`,
            answer: 'ss -tulnp',
            alts: ['-tulnp', 'ss -tuln', 'netstat -tulnp'],
          },
          {
            q: 'What command traces the network path to a destination?',
            hint: '"trace" the "route".',
            context: `$ __________ google.com
 1  192.168.1.1  1.2 ms
 2  10.0.0.1     5.4 ms`,
            answer: 'traceroute',
            alts: ['traceroute google.com'],
          },
        ]
      },
      {
        id: 'c102',
        name: 'DNS & Downloads',
        icon: '🔗',
        diff: 'medium',
        xp: 120,
        unlocks: ['c103'],
        desc: 'Query DNS and transfer files over the network.',
        tasks: [
          {
            q: 'What command does a detailed DNS lookup for a domain?',
            hint: 'Like digging for DNS info.',
            context: `$ ___ google.com
;; ANSWER SECTION:
google.com.  300  IN  A  142.250.195.110`,
            answer: 'dig',
            alts: ['nslookup'],
          },
          {
            q: 'What dig flag shows only the resolved IP (short output)?',
            hint: '--short',
            context: `$ dig +_____ google.com
142.250.195.110`,
            answer: '+short',
            alts: ['dig +short'],
          },
          {
            q: 'What command downloads a file from a URL?',
            hint: 'World Wide Web get.',
            context: `$ _____ https://example.com/file.zip
--2026-03-20-- https://example.com/file.zip
Saving to: 'file.zip'`,
            answer: 'wget',
            alts: [],
          },
          {
            q: 'What curl flag saves the output to a specific file?',
            hint: '-o for output file.',
            context: `$ curl __ output.zip https://example.com/file.zip`,
            answer: '-o',
            alts: ['curl -o'],
          },
          {
            q: 'What curl flag shows only the response HEADERS?',
            hint: 'Capital I — like "Info".',
            context: `$ curl __ https://example.com
HTTP/1.1 200 OK
Content-Type: text/html
Server: nginx`,
            answer: '-I',
            alts: ['curl -I', '--head'],
          },
        ]
      },
      {
        id: 'c103',
        name: 'SSH & Port Forwarding',
        icon: '🔐',
        diff: 'hard',
        xp: 160,
        unlocks: ['c601'],
        desc: 'Master SSH for remote access and network tunneling.',
        tasks: [
          {
            q: 'What command generates a new SSH key pair (ed25519)?',
            hint: 'ssh-keygen -t ed25519',
            context: `$ ssh-keygen ___ ed25519
Generating public/private ed25519 key pair.
Enter file: ~/.ssh/id_ed25519`,
            answer: 'ssh-keygen -t ed25519',
            alts: ['ssh-keygen', '-t ed25519'],
          },
          {
            q: 'What command copies your public key to a remote server?',
            hint: 'ssh-copy-id',
            context: `$ ____________ user@server
/usr/bin/ssh-copy-id: INFO: 1 key(s) installed`,
            answer: 'ssh-copy-id',
            alts: [],
          },
          {
            q: 'What SSH flag creates a LOCAL port forward (tunnel)?',
            hint: 'Capital L for Local.',
            context: `$ ssh ___ 8080:internal.host:80 user@jumpserver
# localhost:8080 now reaches internal.host:80`,
            answer: '-L',
            alts: ['ssh -L'],
          },
          {
            q: 'What SSH flag creates a SOCKS5 proxy (dynamic forward)?',
            hint: 'Capital D for Dynamic.',
            context: `$ ssh ___ 9050 user@server
# Use with proxychains for full network pivot`,
            answer: '-D',
            alts: ['ssh -D'],
          },
          {
            q: 'What SSH flag specifies a non-standard port?',
            hint: 'Lowercase -p for port.',
            context: `$ ssh ___ 2222 user@host
# Connect to SSH on port 2222`,
            answer: '-p',
            alts: ['ssh -p'],
          },
        ]
      },
    ]
  },

  // ══════════════════════════════════════════════
  {
    id: 'ch-scripting',
    path: 'scripting',
    num: 'CH 08',
    title: 'Shell Scripting',
    challenges: [
      {
        id: 'c201',
        name: 'Script Basics',
        icon: '📜',
        diff: 'medium',
        xp: 120,
        unlocks: ['c202'],
        desc: 'Write your first shell scripts.',
        tasks: [
          {
            q: 'What is the first line of a bash script called?',
            hint: '"Shebang" line — hash + exclamation + /bin/bash.',
            context: `_____________
# Your script starts here
echo "Hello World"`,
            answer: '#!/bin/bash',
            alts: ['#!/bin/bash', '#! /bin/bash'],
          },
          {
            q: 'How do you assign a variable in bash? (no spaces!)',
            hint: 'NAME=value — no spaces around the equals sign.',
            context: `_________
echo $NAME
# Output: Alice`,
            answer: 'NAME=Alice',
            alts: ['NAME="Alice"', "NAME='Alice'"],
          },
          {
            q: 'What syntax captures command output into a variable?',
            hint: 'Dollar sign with parentheses.',
            context: `TODAY=______date +%Y-%m-%d______
echo $TODAY
# Output: 2026-03-20`,
            answer: '$()',
            alts: ['$(date)', '`date`'],
          },
          {
            q: 'What special variable holds the exit code of the last command?',
            hint: 'Dollar sign + question mark.',
            context: `ls /tmp
echo $_
# 0 = success, non-zero = error`,
            answer: '$?',
            alts: [],
          },
          {
            q: 'What special variable holds the number of arguments passed to a script?',
            hint: 'Dollar sign + hash.',
            context: `./script.sh arg1 arg2 arg3
echo $_ 
# Output: 3`,
            answer: '$#',
            alts: [],
          },
        ]
      },
      {
        id: 'c202',
        name: 'Conditionals & Loops',
        icon: '🔄',
        diff: 'medium',
        xp: 130,
        unlocks: ['c203'],
        desc: 'Control flow with if statements and loops.',
        tasks: [
          {
            q: 'What test flag checks if a file EXISTS?',
            hint: '-f for file.',
            context: `if [ __ "/etc/passwd" ]; then
  echo "File exists"
fi`,
            answer: '-f',
            alts: ['[ -f', 'test -f'],
          },
          {
            q: 'What test flag checks if a DIRECTORY exists?',
            hint: '-d for directory.',
            context: `if [ __ "/var/log" ]; then
  echo "Directory exists"
fi`,
            answer: '-d',
            alts: ['-d'],
          },
          {
            q: 'Write a for loop that iterates over words: web01 web02 db01',
            hint: 'for x in a b c; do ... done',
            context: `_____ host in web01 web02 db01; do
  echo "Pinging $host"
done`,
            answer: 'for',
            alts: ['for host', 'for x'],
          },
          {
            q: 'What keyword ends a while or for loop?',
            hint: '"done" closes the do...done block.',
            context: `while [ $i -lt 5 ]; do
  echo $i; ((i++))
____`,
            answer: 'done',
            alts: [],
          },
          {
            q: 'What set option exits a script immediately on any error?',
            hint: 'set -e — e for exit on error.',
            context: `#!/bin/bash
set ___
# Any command failure = script stops`,
            answer: 'set -e',
            alts: ['-e', 'set -euo pipefail'],
          },
        ]
      },
      {
        id: 'c203',
        name: 'Text Processing',
        icon: '🔤',
        diff: 'hard',
        xp: 150,
        unlocks: ['c701'],
        desc: 'Master sed, awk and text manipulation.',
        tasks: [
          {
            q: 'What sed command replaces ALL occurrences of "http" with "https"?',
            hint: "s/old/new/g — g flag for global.",
            context: `$ echo "http://site.com" | sed _______________
https://site.com`,
            answer: "sed 's/http/https/g'",
            alts: ["s/http/https/g", "'s/http/https/g'"],
          },
          {
            q: 'What flag makes sed edit a file IN-PLACE?',
            hint: '-i for in-place.',
            context: `$ sed __ 's/old/new/g' config.txt
# File is modified directly`,
            answer: '-i',
            alts: ['sed -i'],
          },
          {
            q: 'What awk command prints the FIRST field of each line?',
            hint: '{print $1} — $1 is field 1.',
            context: `$ echo "root x 0 0" | awk '{print __}'
root`,
            answer: '$1',
            alts: ["{print $1}", 'awk {print $1}'],
          },
          {
            q: 'What awk flag sets the field delimiter to colon (:)?',
            hint: '-F for Field separator.',
            context: `$ awk __ ':' '{print $1}' /etc/passwd
root
alice`,
            answer: '-F:',
            alts: ['-F :', '-F'],
          },
          {
            q: 'What command removes duplicate lines (input must be sorted first)?',
            hint: 'unique — shortened.',
            context: `$ sort file.txt | ____
apple
banana
cherry`,
            answer: 'uniq',
            alts: [],
          },
        ]
      },
    ]
  },

  // ══════════════════════════════════════════════
  {
    id: 'ch-security',
    path: 'security',
    num: 'CH 09',
    title: 'Security',
    challenges: [
      {
        id: 'c301',
        name: 'Firewall with ufw',
        icon: '🛡️',
        diff: 'hard',
        xp: 150,
        unlocks: ['c302'],
        desc: 'Configure the Linux firewall with ufw.',
        tasks: [
          {
            q: 'What command enables the ufw firewall?',
            hint: 'ufw enable.',
            context: `$ ufw ______
Firewall is active and enabled on system startup`,
            answer: 'ufw enable',
            alts: ['enable'],
          },
          {
            q: 'What command allows SSH through the firewall?',
            hint: 'ufw allow + service name.',
            context: `$ ufw _____ ssh
Rule added
Rule added (v6)`,
            answer: 'ufw allow ssh',
            alts: ['allow ssh', 'ufw allow 22'],
          },
          {
            q: 'What ufw command blocks all incoming connections by default?',
            hint: 'ufw default deny incoming.',
            context: `$ ufw default ____ incoming
Default incoming policy changed to 'deny'`,
            answer: 'deny',
            alts: ['ufw default deny', 'default deny incoming'],
          },
          {
            q: 'What command shows all current ufw rules?',
            hint: 'ufw status verbose.',
            context: `$ ufw ______ verbose
Status: active
To      Action  From
22/tcp  ALLOW   Anywhere`,
            answer: 'ufw status',
            alts: ['status', 'ufw status verbose'],
          },
        ]
      },
      {
        id: 'c302',
        name: 'SSH Hardening',
        icon: '🔒',
        diff: 'hard',
        xp: 160,
        unlocks: ['c303'],
        desc: 'Harden SSH configuration against attacks.',
        tasks: [
          {
            q: 'What sshd_config directive disables root login?',
            hint: 'PermitRootLogin no.',
            context: `# /etc/ssh/sshd_config
_______________ no
# Never allow direct root SSH access`,
            answer: 'PermitRootLogin no',
            alts: ['PermitRootLogin', 'no'],
          },
          {
            q: 'What directive disables password auth (keys only)?',
            hint: 'PasswordAuthentication no.',
            context: `# /etc/ssh/sshd_config
_____________________ no
# Only SSH keys allowed`,
            answer: 'PasswordAuthentication no',
            alts: ['PasswordAuthentication', 'PasswordAuthentication no'],
          },
          {
            q: 'What command TESTS your sshd_config for syntax errors?',
            hint: 'sshd -t (t = test).',
            context: `$ sudo sshd __
# If silent = no errors. ALWAYS test before reload!`,
            answer: 'sshd -t',
            alts: ['-t', 'sudo sshd -t'],
          },
          {
            q: 'What command reloads SSH after config changes?',
            hint: 'systemctl reload sshd.',
            context: `$ sudo systemctl ______ sshd
# Applies new config without disconnecting sessions`,
            answer: 'systemctl reload sshd',
            alts: ['reload', 'systemctl reload'],
          },
        ]
      },
      {
        id: 'c303',
        name: 'Security Auditing',
        icon: '🔎',
        diff: 'expert',
        xp: 200,
        unlocks: ['c401'],
        desc: 'Audit your system for security vulnerabilities.',
        tasks: [
          {
            q: 'What command runs a full system security audit (Kali/Linux)?',
            hint: 'lynis audit system.',
            context: `$ _____ audit system
[ Lynis 3.0.8 ]
...
Hardening index : 67 [#############      ]`,
            answer: 'lynis audit system',
            alts: ['lynis'],
          },
          {
            q: 'What command scans for rootkits?',
            hint: 'rkhunter --check.',
            context: `$ _______ --check
[ Rootkit Hunter version 1.4.6 ]
Checking for rootkits...`,
            answer: 'rkhunter --check',
            alts: ['rkhunter'],
          },
          {
            q: 'What command finds files with NO owner (orphaned files)?',
            hint: 'find / -nouser',
            context: `$ find / _______ 2>/dev/null
/opt/unknown_binary
/tmp/suspicious_file`,
            answer: 'find / -nouser',
            alts: ['-nouser'],
          },
          {
            q: 'What command shows failed login attempts?',
            hint: '"last" + b for "bad" logins.',
            context: `$ _____
root     ssh:notty  45.33.32.156  Fri Mar 20 02:11 - 02:11  (00:00)
root     ssh:notty  45.33.32.156  Fri Mar 20 02:11 - 02:11  (00:00)`,
            answer: 'lastb',
            alts: [],
          },
        ]
      },
    ]
  },

  // ══════════════════════════════════════════════
  {
    id: 'ch-sysadmin',
    path: 'basics',
    num: 'CH 10',
    title: 'System Admin',
    challenges: [
      {
        id: 'c401',
        name: 'Disk & Services',
        icon: '💾',
        diff: 'medium',
        xp: 120,
        unlocks: ['c402'],
        desc: 'Manage disk space and systemd services.',
        tasks: [
          {
            q: 'What command shows disk usage in human-readable format?',
            hint: 'df -h — disk free, human readable.',
            context: `$ df __
Filesystem      Size  Used Avail Use%
/dev/sda1        50G   22G   26G  46%`,
            answer: 'df -h',
            alts: ['-h', 'df'],
          },
          {
            q: 'What command shows the total size of a directory?',
            hint: 'du -sh [dir] — disk usage, summary, human.',
            context: `$ du ___ /var/log
2.3G    /var/log`,
            answer: 'du -sh',
            alts: ['-sh', 'du -sh /var/log'],
          },
          {
            q: 'What command checks the status of a systemd service?',
            hint: 'systemctl status [service].',
            context: `$ systemctl ______ nginx
● nginx.service - A high performance web server
   Active: active (running) since...`,
            answer: 'systemctl status',
            alts: ['status', 'systemctl status nginx'],
          },
          {
            q: 'What command enables a service to start automatically at boot?',
            hint: 'systemctl enable [service].',
            context: `$ systemctl ______ nginx
Created symlink /etc/systemd/system/multi-user.target.wants/nginx.service`,
            answer: 'systemctl enable',
            alts: ['enable'],
          },
          {
            q: 'What command lists all FAILED systemd units?',
            hint: 'systemctl list-units --failed.',
            context: `$ systemctl list-units ________
● mysql.service  failed
● redis.service  failed`,
            answer: '--failed',
            alts: ['systemctl list-units --failed'],
          },
        ]
      },
      {
        id: 'c402',
        name: 'Cron Jobs',
        icon: '⏰',
        diff: 'hard',
        xp: 140,
        unlocks: ['c501'],
        desc: 'Schedule automated tasks with cron.',
        tasks: [
          {
            q: 'What command opens your personal crontab for editing?',
            hint: 'crontab -e.',
            context: `$ crontab __
# Opens editor with your scheduled jobs`,
            answer: 'crontab -e',
            alts: ['-e'],
          },
          {
            q: 'What command lists your current cron jobs?',
            hint: 'crontab -l.',
            context: `$ crontab __
*/5 * * * * /usr/bin/backup.sh
0 2 * * * /usr/bin/cleanup.sh`,
            answer: 'crontab -l',
            alts: ['-l'],
          },
          {
            q: 'In cron syntax "*/5 * * * *" — what does */5 mean?',
            hint: 'Every 5 minutes.',
            context: `# Cron: min  hour  day  month  weekday
# */5  means every ___ minutes`,
            answer: 'every 5 minutes',
            alts: ['every 5', '5 minutes', 'every five minutes'],
          },
          {
            q: 'What cron shorthand runs a job ONCE at system boot?',
            hint: '@reboot',
            context: `_______ /opt/startup_script.sh
# Runs once when the system boots`,
            answer: '@reboot',
            alts: [],
          },
        ]
      },
      {
        id: 'c501',
        name: 'Logs & Monitoring',
        icon: '📊',
        diff: 'hard',
        xp: 150,
        unlocks: ['c601'],
        desc: 'Read system logs and monitor performance.',
        tasks: [
          {
            q: 'What command follows journal logs in real-time?',
            hint: 'journalctl -f.',
            context: `$ journalctl __
-- Logs begin at... --
Mar 20 14:32 systemd[1]: Started Session 5`,
            answer: 'journalctl -f',
            alts: ['-f', 'journalctl'],
          },
          {
            q: 'What journalctl flag shows logs for a specific service only?',
            hint: '-u for unit.',
            context: `$ journalctl __ nginx
-- Logs for nginx.service --
Mar 20 14:00 nginx[1234]: Starting nginx...`,
            answer: '-u',
            alts: ['-u nginx', 'journalctl -u'],
          },
          {
            q: 'What command shows memory and swap usage?',
            hint: 'free -h.',
            context: `$ free __
              total   used   free
Mem:           15Gi   4.2Gi  10Gi
Swap:           2Gi   128Mi   1.8Gi`,
            answer: 'free -h',
            alts: ['free', '-h'],
          },
          {
            q: 'What command shows CPU and memory of top processes interactively?',
            hint: 'A 3-letter command — enhanced version is htop.',
            context: `# Real-time process view with CPU/memory stats`,
            answer: 'top',
            alts: ['htop'],
          },
        ]
      },
      {
        id: 'c601',
        name: 'Packages & Updates',
        icon: '📦',
        diff: 'easy',
        xp: 100,
        unlocks: ['c701'],
        desc: 'Manage software packages on Debian/Kali.',
        tasks: [
          {
            q: 'What command refreshes the package index?',
            hint: 'apt update.',
            context: `$ sudo apt ______
Get:1 http://kali.org kali-rolling InRelease
Reading package lists... Done`,
            answer: 'apt update',
            alts: ['update'],
          },
          {
            q: 'What command installs a package without asking for confirmation?',
            hint: 'apt install with -y flag.',
            context: `$ sudo apt install __ nmap
# -y answers yes to all prompts`,
            answer: 'apt install -y',
            alts: ['-y', 'apt install nmap -y'],
          },
          {
            q: 'What command removes a package AND its config files?',
            hint: 'apt purge (stronger than remove).',
            context: `$ sudo apt _____ nginx
Removing nginx ...
Purging configuration files...`,
            answer: 'apt purge',
            alts: ['purge'],
          },
          {
            q: 'What command removes unused dependency packages?',
            hint: 'apt autoremove.',
            context: `$ sudo apt __________
The following packages will be REMOVED:
  libssl1.0.0 (not needed anymore)`,
            answer: 'apt autoremove',
            alts: ['autoremove'],
          },
        ]
      },
      {
        id: 'c701',
        name: 'Master Challenge',
        icon: '🏆',
        diff: 'expert',
        xp: 300,
        unlocks: [],
        desc: 'The ultimate challenge — prove you have mastered Linux fundamentals from basics to security.',
        tasks: [
          {
            q: 'What one-liner shows the top 10 largest files on the entire system?',
            hint: 'find / -type f -printf then sort -rn | head -10',
            context: `$ find / -type f -printf '%s %p\\n' 2>/dev/null | _______ | head -10
4294967296 /var/lib/mysql/ibdata1
2147483648 /home/alice/backup.tar.gz`,
            answer: 'sort -rn',
            alts: ['| sort -rn', 'sort -rn | head'],
          },
          {
            q: 'What command extracts all IP addresses from a log file using regex?',
            hint: 'grep -oE with the IP pattern.',
            context: `$ grep _____ '([0-9]{1,3}\\.){3}[0-9]{1,3}' access.log
192.168.1.50
45.33.32.156`,
            answer: 'grep -oE',
            alts: ['-oE'],
          },
          {
            q: 'What is the strict bash script mode that catches all errors?',
            hint: 'set with three flags: -e -u -o pipefail combined.',
            context: `#!/bin/bash
set _______________
# Exits on error, unset vars, and pipe failures`,
            answer: 'set -euo pipefail',
            alts: ['-euo pipefail', 'set -e -u -o pipefail'],
          },
          {
            q: 'What awk one-liner counts unique IPs in a web access log?',
            hint: "awk '{count[$1]++} END {for(ip in count) print count[ip], ip}'",
            context: `$ awk '____________' /var/log/nginx/access.log | sort -rn
1423 192.168.1.100
  89 45.33.32.156`,
            answer: '{count[$1]++} END {for(ip in count) print count[ip], ip}',
            alts: ['count[$1]++', 'awk count'],
          },
          {
            q: 'What command generates a strong random password using openssl?',
            hint: 'openssl rand -base64 24',
            context: `$ openssl rand _______ 24
K8mXpQ9NvL3RjT2wYcZ6aF5bH1dE0s==`,
            answer: 'openssl rand -base64 24',
            alts: ['-base64', '-base64 24'],
          },
        ]
      },
    ]
  },
];

// Flatten all challenges
const ALL_CHALLENGES = CHAPTERS.flatMap(ch => ch.challenges);

// Build a lookup map
const CHALLENGE_MAP = {};
ALL_CHALLENGES.forEach(c => { CHALLENGE_MAP[c.id] = c; });
