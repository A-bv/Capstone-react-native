"""Draws docs/architecture.svg, the diagram shown in the README.

When the app changes, edit PARTS and USES below, then run:

    python3 docs/generate_architecture.py

Needs Python 3 only. The script tries card orders and block positions and keeps
the layout with the fewest arrow crossings (about a minute).
"""
import html
import itertools
import math
import pathlib

OUTPUT = pathlib.Path(__file__).with_name('architecture.svg')

# Layout: canvas width, left column x, block width, right column x
W=914; LX,BW,RX=108,316,586; CW=BW-16; GAP=34
# USES: (part, part it uses, 1 if each uses the other). Check against the imports.
E=[('gate','router',1),('gate','screens',0),('gate','state',0),('gate','store',0),('layouts','router',1),('layouts','assets',0),
   ('screens','router',1),('screens','comps',0),('screens','state',0),('screens','style',0),('screens','valid',0),('screens','store',0),('screens','assets',0),
   ('comps','assets',0),('comps','style',0),('comps','state',0),('store','device',0)]
# PARTS: name, role, tags (kind, colour class, what or where)
INFO={
'gate':('Startup gate','The entry file: picks the first screen.',[('FILE','kb','app/index.jsx')]),
'layouts':('Layouts','Group the screens and load the fonts.',[('FILES','kb','_layout.jsx (one per group)')]),
'router':('Router','Moves between screens: one per file in app/.',[('LIBRARY','kp','Expo Router')]),
'screens':('Screens','Each page: its layout, texts and tap actions.',[('FILES','kb','app/ (one file per screen)')]),
'comps':('Components','Reusable button, field, header and photos.',[('FILES','kb','components/')]),
'state':('Local state','Temporary values, like text being typed.',[('LIBRARY','kp','React (useState)')]),
'style':('Styling','Short style codes for colours and fonts.',[('LIBRARY','kp','NativeWind'),('CONFIG','kg','tailwind.config.js')]),
'valid':('Validation','Checks the sign-up form, returns errors.',[('FILE','kb','utils/validation.js')]),
'store':('Storage service','Only code that touches saved data.',[('FILE','kb','utils/storage.js')]),
'device':('Device store','Name and email, never the password.',[('LIBRARY','kp','AsyncStorage')]),
'assets':('Assets','Photos, icons and fonts packed in the app.',[('FOLDER','kb','assets/'),('FILES','kb','constants/')]),
'net':('None','No server: data stays on the phone.',[('NONE','kn','nothing to build')])}
H={n:76+20*(len(v[2])-1) for n,v in INFO.items()}; H['screens']=128; H['gate']=88; H['comps']=84
BL={'nav':('NAVIGATION','picks which screen is shown'),'pres':('PRESENTATION','what the user sees'),'logic':('LOGIC','rules behind the screens'),
    'pers':('PERSISTENCE','saved on the phone'),'built':('BUILT-IN CONTENT','shipped in the app'),'net':('NETWORKING','talking to a server')}
SUBX={'nav':128,'pres':146,'logic':72,'pers':128,'built':172,'net':126}
TOP=92
def bh(cards): return 34+sum(H[c] for c in cards)+GAP*(len(cards)-1)+8
def layout(nav,pres,rorder,place,flip=False):
    blocks={}; r={}
    def put(b,x,y,cards):
        blocks[b]=(x,y,BW,bh(cards)); cy=y+34
        for c in cards: r[c]=(x+8,cy,CW,H[c]); cy+=H[c]+GAP
    first,second=(('pres',pres),('nav',nav)) if flip else (('nav',nav),('pres',pres))
    put(first[0],LX,TOP,first[1]); py=TOP+bh(first[1])+40; put(second[0],LX,py,second[1]); bot=py+bh(second[1])
    cont={'logic':['valid'],'pers':['store','device'],'built':['assets'],'net':['net']}
    order=list(rorder)+['net']; hs=[bh(cont[b]) for b in order]; free=bot-TOP-sum(hs)
    if free<3*20: return None
    gaps=[free*p for p in place]; y=TOP
    for i,b in enumerate(order):
        put(b,RX,y,cont[b]); y+=hs[i]+(gaps[i] if i<3 else 0)
    return blocks,r,bot
def bez(p,n=40):
    out=[]
    for k in range(n+1):
        t=k/n; u=1-t
        out.append(tuple(u**3*p[0][i]+3*u*u*t*p[1][i]+3*u*t*t*p[2][i]+t**3*p[3][i] for i in (0,1)))
    return out
def route(r):
    kind=[]; ends={}
    for i,(a,b,m) in enumerate(E):
        ca,cb=r[a][0],r[b][0]
        if ca==cb:
            up,dn=(a,b) if r[a][1]<r[b][1] else (b,a)
            if abs(r[dn][1]-(r[up][1]+r[up][3])-GAP)<1: kind.append('v'); continue
            kind.append('arc'); s=('L','L') if ca==LX+8 else ('R','R')
        else: kind.append('x'); s=('R','L') if ca<cb else ('L','R')
        for n_,o_,e_,sd in ((a,b,0,s[0]),(b,a,1,s[1])):
            oy=r[o_][1]+r[o_][3]/2
            key=(0 if oy<r[n_][1] else 1,-oy) if kind[i]=='arc' else (1,oy)
            ends.setdefault((n_,sd),[]).append((key,i,e_))
    pt={}
    for (n,s),l in ends.items():
        x,y,w,h=r[n]; l.sort(); k=len(l)
        for j,(_,i,e) in enumerate(l): pt[(i,e)]=(x+w if s=='R' else x, y+10+(h-20)*(j+.5)/k)
    curves=[]
    for i,(a,b,m) in enumerate(E):
        if kind[i]=='v':
            up,dn=(a,b) if r[a][1]<r[b][1] else (b,a); x=r[up][0]+r[up][2]/2
            p={up:(x,r[up][1]+r[up][3]),dn:(x,r[dn][1])}; A,B=p[a],p[b]; c=[A,(x,(2*A[1]+B[1])/3),(x,(A[1]+2*B[1])/3),B]
        else:
            A,B=pt[(i,0)],pt[(i,1)]
            if kind[i]=='arc':
                d=min(124,20+abs(B[1]-A[1])*0.195); s=-1 if A[0]<RX else 1
                c=[A,(A[0]+s*d,A[1]),(B[0]+s*d,B[1]),B]
            else:
                dx=(B[0]-A[0])*0.5; c=[A,(A[0]+dx,A[1]),(B[0]-dx,B[1]),B]
        curves.append(c)
    return kind,curves
def inrect(p,rc,m=0): return rc[0]-m<p[0]<rc[0]+rc[2]+m and rc[1]-m<p[1]<rc[1]+rc[3]+m
def ccw(a,b,c): return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def cross(p,q): return ccw(p[0],p[1],q[0])*ccw(p[0],p[1],q[1])<0 and ccw(q[0],q[1],p[0])*ccw(q[0],q[1],p[1])<0
def score(r):
    kind,cur=route(r); poly=[bez(c,28) for c in cur]
    bb=[(min(p[0] for p in l),min(p[1] for p in l),max(p[0] for p in l),max(p[1] for p in l)) for l in poly]
    hits=sum(any(inrect(p,rc,3) for p in l[2:-2]) for i,l in enumerate(poly) for n,rc in r.items() if n not in E[i][:2])
    X=0
    for i in range(len(E)):
        for j in range(i+1,len(E)):
            a,b=bb[i],bb[j]
            if a[0]>b[2] or b[0]>a[2] or a[1]>b[3] or b[1]>a[3]: continue
            X+=sum(cross((poly[i][k],poly[i][k+1]),(poly[j][l],poly[j][l+1])) for k in range(28) for l in range(28))
    L=sum(math.dist(c[0],c[3]) for c in cur)
    return (hits*1000+X*20+kind.count('arc')*3+L*0.004,hits,X)
places=[(a/10,b/10,(10-a-b)/10) for a in range(0,11) for b in range(0,11-a)]
cands=[]
for flip in (False,):
    for nav in itertools.permutations(['gate','router','layouts']):
        for pres in itertools.permutations(['screens','comps','state','style']):
            for ro in itertools.permutations(['logic','pers','built']):
                tries=[layout(nav,pres,ro,pl,flip) for pl in ((1/3,1/3,1/3),(0.4,0.2,0.4),(0.2,0.2,0.6))]
                tries=[score(t[1]) for t in tries if t]
                if tries: cands.append((min(tries),nav,pres,ro,flip))
cands.sort(key=lambda c:c[0][0])
best=None
for s_,nav,pres,ro,flip in cands[:60]:
    for pl in places:
        res=layout(nav,pres,ro,pl,flip)
        if res is None or min(pl)*(res[2]-TOP-sum(res[0][b][3] for b in ('logic','pers','built','net')))<16: continue
        sc_=score(res[1])
        if best is None or sc_[0]<best[0][0]: best=(sc_,nav,pres,ro,pl,flip)
s,nav,pres,ro,pl,flip=best; blocks,r,bot=layout(nav,pres,ro,pl,flip); kind,cur=route(r)
print('hits',s[1],'crossings',s[2],'flip',flip,nav,pres,ro,pl)
STYLE="""<style>
    .bg { fill: #ffffff; }
    .band { fill: #f3f5f8; }
    .band-dash { fill: #f6f8fa; stroke: #8c959f; stroke-width: 1.4; stroke-dasharray: 6 5; }
    .card { fill: #ffffff; stroke: #dfe3e8; stroke-width: 1; }
    .card-dash { fill: #ffffff; stroke: #afb8c1; stroke-width: 1.2; stroke-dasharray: 5 4; }
    .key { fill: #ffffff; stroke: #d0d7de; stroke-width: 1.2; }
    .layer { font: 700 13px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; fill: #0969da; letter-spacing: 0.1em; }
    .layer-off { font: 700 13px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; fill: #8c959f; letter-spacing: 0.1em; }
    .sub { font: italic 12.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; fill: #6e7781; }
    .nm { font: 600 14.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; fill: #1f2328; }
    .nm-off { font: 600 14px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; fill: #6e7781; }
    .cl { font: 600 14px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; fill: #8c959f; }
    .ds { font: 13px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; fill: #424a53; }
    .k { font: 700 10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; letter-spacing: 0.06em; }
    .kb { fill: #0969da; }
    .kp { fill: #8250df; }
    .kg { fill: #1a7f37; }
    .ko { fill: #bc4c00; }
    .kn { fill: #8c959f; }
    .sep { font: 12px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; fill: #afb8c1; }
    .tn { font: 12px ui-monospace, SFMono-Regular, Menlo, monospace; fill: #59636e; }
    .lg { font: 12.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; fill: #59636e; }
    .link { stroke: #59636e; stroke-width: 1.7; fill: none; stroke-linecap: round; }
    .start { stroke: #ffffff; stroke-width: 1.4; }
    .pill { fill-opacity: 0.11; }
    .p-kb { fill: #0969da; } .p-kp { fill: #8250df; } .p-kg { fill: #1a7f37; } .p-ko { fill: #bc4c00; } .p-kn { fill: #8c959f; }
    @media (prefers-color-scheme: dark) {
      .bg { fill: #0d1117; }
      .band { fill: #151b23; }
      .start { stroke: #0d1117; }
      .pill { fill-opacity: 0.2; }
      .p-kb { fill: #4493f8; } .p-kp { fill: #a371f7; } .p-kg { fill: #3fb950; } .p-ko { fill: #f0883e; } .p-kn { fill: #8c959f; }
      .band-dash { fill: #151b23; stroke: #6e7781; }
      .card, .key { fill: #0d1117; stroke: #3d444d; }
      .card-dash { fill: #0d1117; stroke: #6e7781; }
      .layer-off, .cl { fill: #6e7781; }
      .layer { fill: #4493f8; }
      .sub, .nm-off { fill: #8c959f; }
      .nm { fill: #f0f6fc; }
      .ds { fill: #c9d1d9; }
      .kb { fill: #4493f8; }
      .kp { fill: #a371f7; }
      .kg { fill: #3fb950; }
      .ko { fill: #f0883e; }
      .kn { fill: #8c959f; }
      .sep { fill: #3d444d; }
      .tn, .lg { fill: #9198a1; }
      .link { stroke: #9198a1; }
    }
  </style>"""

def esc(t): return html.escape(t,quote=False)
def T(x,y,c,t,e=''): return f'<text class="{c}" x="{round(x,1)}" y="{round(y,1)}"{e}>{esc(t)}</text>'
def tag(x,y,k,c,v,cls='tn'):
    """A tag: the kind in a tinted pill, then what or where."""
    w=round(len(k)*7.1,1)
    return (f'<rect class="pill p-{c}" x="{x}" y="{round(y-11.5,1)}" width="{w+14}" height="16" rx="8"/>'
            f'<text class="k {c}" x="{x+7}" y="{round(y,1)}" textLength="{w}">{k}</text>'
            f'<text class="{cls}" x="{x+w+22}" y="{round(y,1)}">{esc(v)}</text>')
bands=[];cards=[]
for b,(x,y,w,h) in blocks.items():
    off=b=='net'
    bands+=[f'<rect class="{"band-dash" if off else "band"}" data-block="{b}" x="{x}" y="{y:.1f}" width="{w}" height="{h}" rx="14"/>',T(x+16,y+22,'layer-off' if off else 'layer',BL[b][0]),T(x+SUBX[b],y+22,'sub',BL[b][1])]
for n,(x,y,w,h) in r.items():
    name,ds,tags=INFO[n]; off=n=='net'
    cards+=[f'<rect class="{"card-dash" if off else "card"}" data-id="{n}" x="{x}" y="{y:.1f}" width="{w}" height="{h}" rx="10" filter="url(#sh)"/>',
            f'<text class="{"nm-off" if off else "nm"}" x="{x+16}" y="{y+22:.1f}">{name}</text>', T(x+16,y+42,'ds',ds)]
    for i,(k,c,v) in enumerate(tags): cards.append(tag(x+16,y+63+i*20,k,c,v))
CLS={'gate':'c0','router':'c1','layouts':'c2','screens':'c3','comps':'c4','store':'c5'}
def cls(a,b): return 'c1' if 'router' in (a,b) else CLS[a]
wires=[]; dots=[]
for i,(a,b,m) in enumerate(E):
    c=cur[i]; f=lambda p:f'{p[0]:.1f},{p[1]:.1f}'
    k_=cls(a,b); wires.append(f'<path class="link {k_}" data-a="{a}" data-b="{b}" data-m="{m}" d="M{f(c[0])} C{f(c[1])} {f(c[2])} {f(c[3])}" marker-end="url(#a-{k_})"'+(f' marker-start="url(#a-{k_})"' if m else '')+'/>')
    if not m: dots.append(f'<circle class="start h-{k_}" cx="{c[0][0]:.1f}" cy="{c[0][1]:.1f}" r="3.2"/>')
for n,k_ in CLS.items():
    x,y,w,h=r[n]
    cards.append(f'<path class="edge-{k_}" data-edge="{n}" d="M{x+5},{y+0.6:.1f} V{y+h-0.6:.1f} Q{x+0.6},{y+h-0.6:.1f} {x+0.6},{y+h-10:.1f} V{y+10:.1f} Q{x+0.6},{y+0.6:.1f} {x+5},{y+0.6:.1f} Z"/>')
key=['<path class="link c3" d="M16,30 H54" marker-end="url(#a-c3)"/>',T(64,34,'lg','A uses B, in the colour of A\'s card'),
 '<path class="link c1" d="M318,30 H356" marker-end="url(#a-c1)" marker-start="url(#a-c1)"/>',T(366,34,'lg','each uses the other'),
 '<rect class="band-dash" x="548" y="22" width="34" height="16" rx="5"/>',T(592,34,'lg','a layer this app does not have')]
kx=14
for k,c,dd in [('FILE','kb','this app\'s own code'),('LIBRARY','kp','made by others'),('FRAMEWORK','kp','runs the app'),('CONFIG','kg','settings'),('LANGUAGE','ko','code language')]:
    key.append(tag(kx,62,k,c,dd,'lg')); kx+=len(k)*7.1+22+len(dd)*6.5+24
py=bot+24
plat=[f'<rect class="band" x="12" y="{py}" width="890" height="142" rx="14"/>',T(28,py+22,'layer','PLATFORM'),T(124,py+22,'sub','what everything above is written in and runs on')]
cw=(890-32)//3
for i,(n,ds,tags) in enumerate([('Language','All the code is JavaScript.',[('LANGUAGE','ko','JavaScript')]),('React Native','Makes the iPhone and Android app.',[('FRAMEWORK','kp','React Native')]),('Expo','Tools that build and run the app.',[('FRAMEWORK','kp','Expo'),('CONFIG','kg','app.json')])]):
    x=20+i*(cw+8)
    plat+=[f'<rect class="card" x="{x}" y="{py+34}" width="{cw}" height="98" rx="10" filter="url(#sh)"/>',f'<text class="nm" x="{x+16}" y="{py+56}">{n}</text>',T(x+16,py+76,'ds',ds)]
    for j,(k,c,v) in enumerate(tags): plat.append(tag(x+16,py+97+j*20,k,c,v))
Ht=int(py+154)
desc=('How the app is built, one block per layer, with arrows from each part to the parts it uses. '
      + ' '.join(f"{INFO[a][0]} uses {INFO[b][0]}" + (', and the reverse.' if m else '.') for a,b,m in E))
defs='<defs>'+''.join(f'<marker id="a-c{i}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path class="h-c{i}" d="M0,0 L10,5 L0,10 z"/></marker>' for i in range(6))+'<filter id="sh" x="-5%" y="-10%" width="110%" height="130%"><feDropShadow dx="0" dy="1" stdDeviation="1.6" flood-color="#1f2328" flood-opacity="0.07"/></filter></defs>'
light=['#0b7f86','#b3243b','#6b7a0f','#c2359b','#8a5a2b','#4a5568']; dark=['#39c5cf','#ff7b72','#b8c34a','#f778ba','#d29a6a','#a3b1c6']
def rules(cols): return ' '.join(f'.link.c{i} {{ stroke: {c}; }} .h-c{i} {{ fill: {c}; }} .edge-c{i} {{ fill: {c}; }}' for i,c in enumerate(cols))
style=STYLE.replace('</style>','  '+rules(light)+' @media (prefers-color-scheme: dark) { '+rules(dark)+' }\n  </style>')
out=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {Ht}" width="{W}" height="{Ht}" role="img" aria-labelledby="title desc">','  <title id="title">Little Lemon architecture</title>',f'  <desc id="desc">{esc(desc)}</desc>','  '+style,'  '+defs,f'  <rect class="bg" x="0" y="0" width="{W}" height="{Ht}" rx="14"/>']
out+=['  '+l for l in bands+cards+wires+dots+key+plat]+['</svg>','']
OUTPUT.write_text('\n'.join(out))
print(f'wrote {OUTPUT.name}: {W}x{Ht}')
