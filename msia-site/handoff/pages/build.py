"""Builds the round-2 pages: shared header, footer and scene code go into each page once."""
import re, sys
A = {'SCENE':'329dfa4c8270bb9b0a69ad865da00744','co':'a55bc08da7acd60739025612184e85df','hero':'c46afc680f5448fa6ea34140399049b1','nd':'a1c5d2f9f4f6509b8aa620c0748781f7','night':'04409390a94f33a286ed8bd864d3580d','quote':'f640b68e0aa2337bcd7fafb91565aff8','s1':'c5787dd6c339fe52a99d34a02175bd29','s2':'04d8bb8ca3562400ac11c529ded12dcf','s3':'fb7f0896e3de3eb46d5c4b18f82e14b6','sold':'7c8bacbc1c8f56fcf69c40f90ac8a26e','auto':'71dbe3c65ede65db101247278a889462','cabin':'d66786b7fe22773d8c9cc2c2a39eb699','condo':'0d0f4c5e8a9b666683780018eb0bc837','house':'cbfd0d4431cb035067fd4c8c6040b142','manufactured':'1862fbd9aef921bb03fa8af211709fa3','renters':'27b3343d72e9297910e1361267dd89b9','whole':'c3c72155e665ffe2a9d5474ef18a7672','LOGO':'6b3d85d3499707ef10a1e1ecb9c4d775','JAMY':'15069e5c0b7eca6efc24f79017d6bd3a','ROBERT':'3d6fb13448bff32842e56716e802db2e'}
B1 = "display: inline-flex; align-items: center; justify-content: center; min-height: 56px; padding: 0 26px; border-radius: 14px; box-sizing: border-box; text-decoration: none; font-weight: 600; font-size: 18px; white-space: nowrap"
HEAD = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>@TITLE@</title>
<script src="./support.js"></script>
@SCRIPT@</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@500;600&family=Funnel+Sans:wght@400;500;600&display=swap">
<style>
body{margin:0}
a{color:#034451}a:hover{color:#175b53}
button,input,select{font:inherit;color:inherit}
button,summary{cursor:pointer}
summary{list-style:none}summary::-webkit-details-marker{display:none}
/* Depth: buttons and choices stand up from the page and press down; cards float. */
.b3,.c3{background-image:linear-gradient(rgba(255,255,255,.3),rgba(255,255,255,0) 60%)!important;transition:transform .16s,box-shadow .16s}
.b3{box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 4px 0 var(--edge),0 7px 8px -1px rgba(2,35,43,.2),0 16px 26px -8px rgba(2,35,43,.42)}
.b3:hover{transform:translateY(-2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 6px 0 var(--edge),0 11px 12px -1px rgba(2,35,43,.2),0 24px 34px -10px rgba(2,35,43,.48)}
.b3:active{transform:translateY(4px);box-shadow:inset 0 2px 4px rgba(2,35,43,.25),0 0 0 var(--edge),0 2px 4px rgba(2,35,43,.3)}
.b3:disabled{transform:none;box-shadow:inset 0 1px 2px rgba(2,35,43,.12);background-image:none!important}
.c3{box-shadow:inset 0 1px 0 #ffffff,0 3px 0 #b4c8c3,0 9px 16px -6px rgba(2,35,43,.32)}
.c3:hover{transform:translateY(-1px);box-shadow:inset 0 1px 0 #ffffff,0 4px 0 #b4c8c3,0 13px 20px -6px rgba(2,35,43,.36)}
.c3[aria-pressed=true],.c3:active{transform:translateY(3px);background-image:none!important;box-shadow:inset 0 3px 6px rgba(20,60,20,.24),inset 0 1px 2px rgba(20,60,20,.2),0 1px 0 rgba(255,255,255,.8)}
.k3,.p3{box-shadow:0 1px 2px rgba(2,35,43,.16),0 8px 14px -4px rgba(2,35,43,.16),0 34px 54px -20px rgba(2,35,43,.44)}
.k3::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.75),inset 0 -5px 0 rgba(2,35,43,.13)}
.t3{transform:perspective(1100px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateY(var(--up,0px));transition:transform .25s ease-out,box-shadow .25s}
.t3 img{transform:scale(1.07) translate(var(--px,0px),var(--py,0px));transition:transform .25s ease-out}
.t3:hover,.t3:focus-visible{--up:-6px;box-shadow:0 2px 3px rgba(2,35,43,.16),0 16px 24px -6px rgba(2,35,43,.2),0 52px 70px -24px rgba(2,35,43,.55)}
.t3:active{--up:-1px}
.i3{box-shadow:inset 0 3px 6px rgba(2,35,43,.14),0 1px 0 #ffffff}
@media (prefers-reduced-motion:reduce){.b3,.c3,.t3,.t3 img{transition:none}.t3,.t3 img{transform:none!important}}
:focus-visible{outline:3px solid #35744e;outline-offset:3px}
</style>
</helmet>
'''
NAV = lambda c: ''.join(f'<a href="{h}" style="color: {c}; text-decoration: none; padding: 12px 0">{t}</a>\n' for h, t in [('HomeInsurance.dc.html','Coverage'),('BuyingAHome.dc.html','Buying a home'),('Team.dc.html','Our team')])
HEADER = f'''<header style="position: relative; z-index: 3; width: 100%; max-width: 1344px; margin: 0 auto; padding: 18px 32px; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 40px">
<a href="Home.dc.html" style="display: block"><img src="@LOGO@" alt="Mountain State Insurance Agency LLC, home" style="display: block; width: 108px; height: auto"></a>
<nav aria-label="Main" style="display: flex; flex-wrap: wrap; align-items: center; gap: 4px clamp(16px, 2.5vw, 36px); font-weight: 500; font-size: 18px">
{NAV('#0b2a31')}</nav>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 22px">
<a href="tel:+17015619400" style="color: #0b2a31; text-decoration: none; padding: 12px 0; font-weight: 600; font-size: 18px">(701) 561-9400</a>
<a href="Quote.dc.html" class="b3" style="{B1}; min-height: 48px; padding: 0 20px; background: #034451; color: #ffffff; --edge: #012832">Get a quote</a>
</div>
</header>
'''
FOOT = f'''<section aria-label="Get in touch" style="position: relative; min-height: 700px; overflow: hidden; background: #021b22; color: #ffffff">
<img src="@night@" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 78% 50%">
<div style="position: relative; max-width: 1344px; margin: 0 auto; padding: 88px 32px 320px; box-sizing: border-box; display: flex; flex-direction: column; gap: 30px; align-items: flex-start">
<h2 style="margin: 0; max-width: 11em; font-family: 'Funnel Display', 'Helvetica Neue', Arial, sans-serif; font-weight: 500; font-size: clamp(40px, 4.8vw, 68px); line-height: 1.04; letter-spacing: -0.03em; text-wrap: balance">@CLOSE@</h2>
<div style="display: flex; flex-wrap: wrap; gap: 14px">
<a href="tel:+17015619400" class="b3" style="{B1}; background: #ffffff; color: #034451; --edge: #b4c8c3">Call (701) 561-9400</a>
<a href="Quote.dc.html" class="b3" style="{B1}; background: #88c62d; color: #02232b; --edge: #5d8f17">Get a quote</a>
</div>
</div>
</section>
<footer style="background: #021b22; color: #c9d9dc">
<div style="max-width: 1344px; margin: 0 auto; padding: 64px 32px 48px; box-sizing: border-box; display: flex; flex-direction: column; gap: 48px; font-size: 16px; line-height: 1.6">
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 32px 48px">
<p style="margin: 0"><strong style="font-weight: 600; color: #ffffff">Mountain State Insurance Agency LLC</strong><br>1600 E Interstate Avenue, Suite 4<br>Bismarck, ND 58503</p>
<p style="margin: 0"><strong style="font-weight: 600; color: #ffffff">Licenses</strong><br>North Dakota #19554449<br>Colorado #644858</p>
<nav aria-label="Footer" style="display: flex; flex-direction: column; align-items: flex-start">
<a href="HomeInsurance.dc.html" style="color: #ffffff; padding: 4px 0">Home insurance</a>
<a href="BuyingAHome.dc.html" style="color: #ffffff; padding: 4px 0">Buying a home</a>
<a href="Team.dc.html" style="color: #ffffff; padding: 4px 0">Our team</a>
</nav>
<nav aria-label="Legal" style="display: flex; flex-direction: column; align-items: flex-start">
<a href="https://msins.us/privacy-policy" style="color: #ffffff; padding: 4px 0">Privacy policy</a>
<a href="https://msins.us/terms-disclosures" style="color: #ffffff; padding: 4px 0">Terms &amp; disclosures</a>
</nav>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(480px, 100%), 1fr)); gap: 14px 48px; font-size: 14px; line-height: 1.55">
@DISC@</div>
<p style="margin: 0; font-size: 14px">© {{{{year}}}} Mountain State Insurance Agency LLC</p>
</div>
</footer>
'''
STAGE = lambda poster, alt, pos='50% 50%': f'''<div ref="{{{{stage}}}}" style="position: absolute; inset: 0">
<img src="@{poster}@" alt="{alt}" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: {pos}; display: block">
<canvas aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%; display: block; opacity: 0; cursor: grab"></canvas>
</div>'''
BASE = '''// Every page shares this: it starts the live 3D scene and keeps the still image if the scene can't run.
// Cards marked data-tilt lean toward the pointer, and the picture inside shifts a little.
const tiltCards = () => {
  if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return () => {};
  let last = null;
  const set = (el, x, y) => [['--rx', -y * 5 + 'deg'], ['--ry', x * 6 + 'deg'], ['--px', -x * 12 + 'px'], ['--py', -y * 8 + 'px']].forEach(([k, v]) => el.style.setProperty(k, v));
  const move = (e) => {
    const el = e.target.closest ? e.target.closest('[data-tilt]') : null;
    if (last && last !== el) set(last, 0, 0);
    last = el;
    if (!el) return;
    const r = el.getBoundingClientRect();
    set(el, (e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
  };
  document.addEventListener('pointermove', move, { passive: true });
  return () => document.removeEventListener('pointermove', move);
};
class Page extends DCLogic {
  constructor(props) {
    super(props);
    this.stageRef = (el) => { this.stage = el; };
  }
  startScene(state, ready, tries = 60) {
    if (this.scene || !this.stage) return;
    if (!window.MSIAScene) {
      if (tries) this.timer = setTimeout(() => this.startScene(state, ready, tries - 1), 120);
      return;
    }
    const canvas = this.stage.querySelector('canvas');
    try { this.scene = new window.MSIAScene(canvas, state); } catch (e) { return; }
    canvas.style.opacity = '1';
    if (ready) this.timer = setTimeout(ready, 350);
  }
  show(patch) { if (this.scene) this.scene.set(patch); }
  componentWillUnmount() { if (this.untilt) this.untilt(); clearTimeout(this.timer); if (this.scene) this.scene.destroy(); }
  shared() { return { stage: this.stageRef, year: new Date().getFullYear() }; }
}
'''
def build(name, title, h, close, w=1440, scene=True):
    s = open(name + '.html').read()
    body, js = s.split('<!--JS-->')
    body = body.replace('@HEADER@', HEADER).replace('@FOOT@', FOOT.replace('@CLOSE@', close)).replace('@B1@', B1)
    body = re.sub(r'@STAGE\((.*?)\|(.*?)(?:\|(.*?))?\)@', lambda m: STAGE(m[1], m[2], m[3] or '50% 50%'), body)
    out = HEAD.replace('@TITLE@', title).replace('@SCRIPT@', '<script src="/_blob/%s"></script>\n' % A['SCENE'] if scene else '') + body
    out += '</x-dc>\n<script type="text/x-dc" data-dc-script data-props=\'{"$preview":{"width":%d,"height":%d}}\'>\n' % (w, h) + BASE + js.strip() + '\n</script>\n</body>\n</html>\n'
    out = out.replace('@DISC@', open('../disc.html').read())
    out = re.sub(r'@(\w+)@', lambda m: '/_blob/' + A[m[1]], out)
    open('../project/' + name + '.dc.html', 'w').write(out)
P = {
 'Home': ('Home: Mountain State Insurance', 6100, 'Rather just talk? Call the office.'),
 'HomeInsurance': ('Home insurance: Mountain State Insurance', 4300, 'Want a second set of eyes on your home policy?'),
 'BuyingAHome': ('Buying a home: Mountain State Insurance', 3900, 'Got a closing date? Let’s line it up.'),
 'Team': ('Our team: Mountain State Insurance', 3700, 'Call, email, or stop by in Bismarck.'),
 'Quote': ('Get a quote: Mountain State Insurance', 900, ''),
}
if __name__ == '__main__':
    import json
    H = json.load(open('heights.json'))
    for k, (t, h, c) in P.items(): build(k, t, H.get(k, h), c)
