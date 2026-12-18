# Build the public site from src/.
#   python3 build.py         → index.html + admin.html (free lessons only) and build/paid.json (members-only lessons, NOT for the public repo)
# Free lessons (first 3 of each section) are baked into index.html; members-only lessons are uploaded to Firestore
# (see SETUP.md) and only signed-in members on the list can read them.
import json, subprocess, os
os.makedirs('build', exist_ok=True)
subprocess.run(['node', 'tools/split.js', 'build'], check=True)
free = json.load(open('build/free.json'))
catalog = json.load(open('build/catalog.json'))
data = ('const LESSONS = ' + json.dumps(free['lessons'], ensure_ascii=False) + ';\n'
        'const EXTRAS = ' + json.dumps(free['extras'], ensure_ascii=False) + ';\n'
        'const LOCKED = ' + json.dumps(catalog, ensure_ascii=False) + ';\n')
cfg = open('src/firebase-config.js').read()
s = open('src/shell.html').read()
s = s.replace('/*DATA*/', data).replace('/*CONFIG*/', cfg).replace('/*MEMBERS*/', open('src/members.js').read()).replace('/*APP*/', open('src/app.js').read())
open('index.html', 'w').write(s)
open('admin.html', 'w').write(open('src/admin.html').read().replace('/*CONFIG*/', cfg))
print('index.html, admin.html, build/paid.json written')
