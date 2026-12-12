// Run-length encode each line: drop the T line, then every maximal
// run of one letter becomes its length followed by the letter. The
// dot in the pattern never matches a newline, so runs stay per line.
f=require('fs')
n=f.readdirSync('/input')[0]
s=f.readFileSync('/input/'+n)+''
o=s.replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0])
f.writeFileSync('/output/'+n.slice(0,-2)+'out',o)
