import numpy as np
from scipy.ndimage import zoom, gaussian_filter
from PIL import Image
from pathlib import Path
p=Path(__file__).resolve().parent.parent/'assets'; p.mkdir(exist_ok=True); rng=np.random.default_rng(171)
def fbm(h,w,levels):
 a=np.zeros((h,w))
 for n,weight in levels:
  raw=rng.random((n,max(2,round(n*w/h))))
  b=zoom(raw,(h/raw.shape[0],w/raw.shape[1]),order=3)[:h,:w]
  a+=weight*b
 return a
h,w=720,1114;y,x=np.mgrid[-1:1:complex(h),-1.55:1.55:complex(w)]; n=fbm(h,w,[(5,.34),(12,.24),(28,.19),(60,.14),(130,.09)]); band=np.exp(-((x+.88*y-.18)/.43)**2)*(.55+.45*np.sin(x*2.5+y+1)**2); v=band*np.maximum(0,n-.34)**1.5*130; v+=np.exp(-((x+.9*y+.1)/.9)**2)*np.maximum(0,n-.42)*13; v=np.clip(v,0,36).astype('uint8'); Image.fromarray(v,'L').convert('RGB').save(p/'milkyway171.jpg',quality=91)
# Physically inspired, not ray traced. normalized event-horizon radius 1; image width 10 radii.
h,w=512,1024;y,x=np.mgrid[-2.5:2.5:complex(h),-5:5:complex(w)]; rot=.10; X=x*np.cos(rot)+y*np.sin(rot); Y=-x*np.sin(rot)+y*np.cos(rot); r=np.hypot(X,Y); theta=np.arctan2(Y,X); noise=fbm(h,w,[(12,.35),(35,.25),(90,.22),(210,.18)]); granular=.64+.75*noise+.16*rng.random((h,w)); asym=.8+.24*np.cos(theta+2.7); rgb=np.zeros((h,w,3));
def add(a,c):
 global rgb
 rgb+=a[...,None]*np.array(c)[None,None,:]
# diffuse glow outside horizon, bright narrow photon ring, layered arcs
add(np.exp(-((r-1.12)/.60)**2)*.16*(r>.94)*asym,[1,.58,.27]); add(np.exp(-((r-1.02)/.19)**2)*.45*asym,[1,.76,.47]);add(np.exp(-((r-1.015)/.038)**2)*1.35*asym,[1,.97,.87]);
for j in range(11):
 rr=1.09+j*.046; width=.010+j*.002; a=np.exp(-((r-rr)/width)**2)*(.38*np.exp(-j*.20))*granular*(.62+.38*np.cos(theta*2+.5+j*.8)**2);add(a,[1,.71,.40])
# lensed back of disk, curved upper and lower with space between rings
for sign in [-1,1]:
 ry=np.hypot(X*.90,Y*(1.04 if sign<0 else 1.10)); mask=1/(1+np.exp(-sign*Y*8)); add(np.exp(-((ry-1.38)/.09)**2)*mask*.19*granular,[1,.76,.48]);add(np.exp(-((ry-1.28)/.022)**2)*mask*.38,[1,.85,.63]);
# projected front accretion band across centre with asymmetry and taper
extent=np.exp(-(np.abs(X)/2.65)**2)*np.maximum(0,1-(np.abs(X)/4.75)**4); boost=.78+.34*np.exp(-((X+1.1)/.9)**2); mid=.065*np.tanh(X*.7); thick=(.045+.09*np.exp(-((np.abs(X)-1.1)/1.4)**2));
add(np.exp(-((Y-mid)/(thick*3.2))**2)*extent*boost*.45*granular,[1,.59,.28]);add(np.exp(-((Y-mid)/thick)**2)*extent*boost*1.5*granular,[1,.85,.60]);add(np.exp(-((Y-mid)/.024)**2)*extent*boost*.85,[1,.98,.88]);
for j in range(12):
 offset=(j-5.5)*.027; a=np.exp(-((Y-mid-offset*(.6+.5*np.abs(X)))/.009)**2)*extent*granular*.15*np.exp(-abs(j-5.5)/5);add(a,[1,.69,.38])
# tonal response, bright white hotspots; image is additive black background
rgb=1-np.exp(-rgb*1.32); rgb=np.clip(rgb,0,1); Image.fromarray((rgb*255).astype('uint8'),'RGB').save(p/'blackhole171.png')
