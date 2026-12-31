# Stress test of the campaign numbers. Run: python3 campaign_numbers.py
import random
random.seed(1)
CARDS,CARD,FILM,ADS,CHECK,CAKE,CAP=300,6,1000,500,200,55,5000
def run(rate,opp,win,val,cards=CARDS,card=CARD):
    m=cards*rate;o=m*opp;c=o*win;cost=FILM+cards*card+ADS+CHECK+min(m,27)*CAKE
    return dict(meetings=m,opps=o,pipeline=o*val,customers=c,revenue=c*val,cost=cost)
f=lambda d:{k:round(v,2) if v<100 else round(v) for k,v in d.items()}
care,amb=(.02,.4,.2,10000),(.09,.6,.25,10000)
print("careful  ",f(run(*care)));print("ambitious",f(run(*amb)))
for n,a in {"half the careful meetings":(.01,.4,.2,10000),"customer worth 5,000":(.02,.4,.2,5000),"customer worth 20,000":(.02,.4,.2,20000)}.items():print(n,f(run(*a)))
print("card costs 10 instead of 6",f(run(*care,card=10)),"| ambitious cost",round(run(*amb,card=10)["cost"]))
r=run(*care);print("customer value needed to break even, careful:",round(r["cost"]/r["customers"]))
def sim(rate,opp,win,val):
    m=sum(random.random()<rate for _ in range(CARDS));c=sum(random.random()<opp*win for _ in range(m));return m,c,c*val
for n,g in {"careful":lambda:care,"ambitious":lambda:amb,"anywhere between, value 5k to 20k":lambda:(random.uniform(.02,.09),random.uniform(.4,.6),random.uniform(.2,.25),random.uniform(5000,20000))}.items():
    S=[sim(*g()) for _ in range(20000)];cost=[FILM+CARDS*CARD+ADS+CHECK+min(m,27)*CAKE for m,_,_ in S]
    print(n,"| no customer at all:",f"{sum(c==0 for _,c,_ in S)/200:.0f}%","| pays back in year one:",f"{sum(v>=k for (_,_,v),k in zip(S,cost))/200:.0f}%")
for n in (0,1,2,3):print("chance of",n,"or fewer meetings from first 100 cards at 2%:",f"{100*sum(__import__('math').comb(100,k)*.02**k*.98**(100-k) for k in range(n+1)):.0f}%")
