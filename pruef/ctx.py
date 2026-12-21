import sys,glob,re
pat=sys.argv[1]; vor=int(sys.argv[2]); nach=int(sys.argv[3])
for f in sorted(glob.glob('inhalt/**/*.m*',recursive=True)):
    s=open(f,encoding='utf8').read()
    for m in re.finditer(pat,s):
        a=max(0,m.start()-vor); b=min(len(s),m.end()+nach)
        print(f"## {f}: {s[a:b]!r}\n")
