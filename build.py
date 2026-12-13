# Build index.html from src/
s=open('src/shell.html').read()
s=s.replace('/*DATA*/',open('src/data.js').read()).replace('/*DATA2*/',open('src/data2.js').read()).replace('/*DATA3*/',open('src/data3.js').read()).replace('/*APP*/',open('src/app.js').read())
open('index.html','w').write(s)
