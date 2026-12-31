# Simple music and effects, made from scratch, so nothing needs a licence.
import numpy as np,wave,os
os.makedirs('out',exist_ok=True)
R=44100;D=[5,5,2.1,2.1,2.6,2.6,6.4,5.6,4.6,5,3.4];S=np.cumsum([0]+D);L=np.zeros(int(S[-1]*R)+R)
def add(t,x,g=1):
    i=int(t*R);n=min(len(x),len(L)-i);L[i:i+n]+=x[:n]*g
def env(n,a=.004,d=6): t=np.arange(n)/R;return np.minimum(t/a,1)*np.exp(-t*d)
def pluck(m,d=.5,k=7): n=int(d*R);t=np.arange(n)/R;f=440*2**((m-69)/12);return sum(np.sin(2*np.pi*f*h*t)/h**1.7 for h in(1,2,3,4))*env(n,.004,k)
def pop_(f=520): n=int(.14*R);t=np.arange(n)/R;return np.sin(2*np.pi*(f*t+900*t*t))*env(n,.002,26)
def noise(d,k,sm=6): x=np.random.default_rng(4).normal(size=int(d*R));x=np.convolve(x,np.ones(sm)/sm,'same');return x*env(len(x),.003,k)
def creak(d=.8): t=np.arange(int(d*R))/R;f=130+70*np.sin(t*7)+t*60;return np.sign(np.sin(2*np.pi*np.cumsum(f)/R))*np.sin(np.pi*t/d)*.4*(np.sin(2*np.pi*31*t)>0)
def horn(): t=np.arange(int(.7*R))/R;f=392*(1+.012*np.sin(38*t));return np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/R))*np.sin(np.pi*t/.7)**.5
b=60/126;ch=[(48,[60,64,67]),(45,[60,64,69]),(41,[60,65,69]),(43,[59,62,67])];mel=[76,74,72,74,76,79,76,72,77,76,74,72,74,71,67,71]
def tune(t0,t1,g=1,lead=1,minor=0):
    k=0;t=t0
    while t<t1-.05:
        r,c=ch[(k//4)%4];q=lambda m:m-(1 if minor and m%12 in(4,9,11) else 0)
        if k%2==0: add(t,pluck(r,.45),.30*g)
        else:
            for m in c: add(t,pluck(q(m),.22,14),.09*g)
        if lead and k%16<14: add(t,pluck(q(mel[k%16]),.4,9),.14*g)
        t+=b;k+=1
tune(0,S[1]+1.6);add(.25,horn(),.16);add(S[1]+.15,creak(),.10)
add(S[1]+2.3,pop_(),.4)
for i in(2,3,4,5): add(S[i],noise(.25,18),.35);add(S[i]+.3,pop_(420+i*60),.35)
tune(S[2],S[6],.9,1);add(S[5]+.7,creak(1.5),.09)
tune(S[6],S[6]+3.2,.7,0);add(S[6]+.7,pop_(),.35);add(S[6]+3.3,pluck(47,1.2,3),.5);add(S[6]+3.3,noise(.3,14),.3)
for i,m in enumerate((67,66,65,64)): add(S[6]+4.1+i*.33,pluck(m,.5+.5*(i==3),4),.26)
tune(S[7],S[8],.6,1,1);add(S[7]+1.2,pop_(),.3)
tune(S[8],S[8]+3.6,.55,0,1)
for i in range(11): add(S[8]+.4+i*.3,noise(.07,60,20),.55)
add(S[8]+3.95,noise(.4,16,40),1.6);add(S[8]+3.95,pluck(36,.5,9),.5)
tune(S[9]+.1,S[10]-.6,.95,1);add(S[9]+2.15,pop_(600),.3)
add(S[10]+.5,creak(.75),.14);add(S[10]+1.5,pop_(640),.45)
for i,m in enumerate((72,79)): add(S[10]+2.3+i*.16,pluck(m,.8,4),.3)
L=L[:int(S[-1]*R)];L=np.tanh(L*1.25);L*=.82/np.abs(L).max();L[-R//3:]*=np.linspace(1,0,R//3)
w=wave.open('out/a.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((L*32767).astype('<i2').tobytes());print('sound',S[-1],'s peak',np.abs(L).max().round(2))
