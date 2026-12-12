from fastapi.testclient import TestClient
from main import app
client=TestClient(app)
def test_health(): assert client.get('/health').json()['status']=='ok'
def test_premium_estimate():
    r=client.post('/premium/estimate',json={'product':'Health Protect Plus','sum_insured':'500000','age':30})
    assert r.status_code==200 and int(r.json()['estimated_annual_premium'])==9000
def test_invalid_age():
    assert client.post('/premium/estimate',json={'product':'Health','sum_insured':'500000','age':12}).status_code==422
