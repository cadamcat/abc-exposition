"""Exact data behind the film's plots (written to abc-data.json).
All triples a+b=c with gcd(a,b)=1, 1<=a<=b, c<=CMAX: quality q = log c / log rad(abc).
The plots use: every hit (c > rad(abc)), a 2-D histogram of the rest, the family (1, 3^(2^j)-1, 3^(2^j)),
the record example 2 + 3^10*109 = 23^5, and the local-norm ledger of that example."""
import json, math
from math import gcd, log
CMAX = 20000
N = CMAX + 1
spf = list(range(N))
for i in range(2, int(N**0.5) + 1):
    if spf[i] == i:
        for j in range(i*i, N, i):
            if spf[j] == j: spf[j] = i
rad = [1]*N
for n in range(2, N):
    p = spf[n]; m = n // p
    rad[n] = rad[m] if m % p == 0 else rad[m]*p
def factor(n):
    f = {}
    d = 2
    while d*d <= n:
        while n % d == 0: f[d] = f.get(d,0)+1; n//=d
        d += 1
    if n > 1: f[n] = f.get(n,0)+1
    return f
def radn(n):
    r = 1
    for p in factor(n): r *= p
    return r
hits = []; total = 0
# histogram over (log10 c, q) for the background
import collections
hist = collections.Counter()
QBINS = 0.02; CBINS = 0.02
for c in range(2, CMAX+1):
    rc = rad[c]
    for a in range(1, c//2 + 1):
        b = c - a
        if gcd(a, b) != 1: continue
        r = rad[a]*rad[b]*rc
        total += 1
        q = log(c)/log(r) if r > 1 else float('inf')
        if c > r: hits.append([a, b, c, r, round(q, 5)])
        hist[(int(math.log10(c)/CBINS), int(q/QBINS))] += 1
print('triples', total, 'hits', len(hits), 'max q', max(h[4] for h in hits))
top = sorted(hits, key=lambda h: -h[4])[:8]
print('top', top)
fam = []
for j in range(1, 6):
    c = 3**(2**j); b = c - 1; r = radn(b)*3
    fam.append(dict(j=j, a=1, b=b, c=c, bfac=factor(b), rad=r, ratio=c/r, bound=2**(j+1)/3, q=log(c)/log(r), v2=factor(b).get(2,0)))
for f in fam: print(f['j'], f['c'], f['bfac'], f['rad'], round(f['ratio'],3), round(f['bound'],3), round(f['q'],4), f['v2'])
# record example
a, b, c = 2, 3**10*109, 23**5
r = 2*3*109*23
H, R = log(c), log(r)
led = dict(a=a, b=b, c=c, rad=r, H=H, R=R, q=H/R, arch=(H+log(a))/2,
           excess={str(p): (e-1)*log(p) for x in (a,b,c) for p, e in factor(x).items()},
           net=(R-log(b))/2)
print(led)
ex = dict(a=3, b=125, c=128, rad=30, q=log(128)/log(30))
print('3+125', ex['q'], 'r72', radn(72))
json.dump(dict(cmax=CMAX, total=total, hits=hits, family=[{k: (v if k!='bfac' else {str(p):e for p,e in v.items()}) for k,v in f.items()} for f in fam],
               ledger=led, hist=[[k[0], k[1], v] for k, v in hist.items()], cbin=CBINS, qbin=QBINS),
          open('abc-data.json','w'))
