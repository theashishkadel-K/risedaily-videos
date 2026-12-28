import cv2, sys, numpy as np
cap=cv2.VideoCapture(sys.argv[1]); fr=[]
while True:
    ok,f=cap.read()
    if not ok: break
    fr.append(cv2.resize(cv2.cvtColor(f,cv2.COLOR_BGR2GRAY),(108,192)).astype(np.int16))
bad=[]
for i in range(1,len(fr)-1):
    a=np.abs(fr[i]-fr[i-1]).mean(); b=np.abs(fr[i]-fr[i+1]).mean(); c=np.abs(fr[i-1]-fr[i+1]).mean()
    if a>6 and b>6 and c<a/3: bad.append(i)
print(sys.argv[1], len(fr), bad)
