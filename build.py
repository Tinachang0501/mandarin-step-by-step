# Build index.html from src/
s=open('src/shell.html').read()
s=s.replace('/*DATA*/',open('src/data.js').read()).replace('/*DATA2*/',open('src/data2.js').read()).replace('/*DATA3*/',open('src/data3.js').read()).replace('/*DATA4*/',open('src/data4.js').read()).replace('/*EXTRA*/',open('src/tw.js').read()+'\n'+open('src/news.js').read()+'\n'+open('src/news_weekly.js').read()).replace('/*APP*/',open('src/app.js').read())
open('index.html','w').write(s)
