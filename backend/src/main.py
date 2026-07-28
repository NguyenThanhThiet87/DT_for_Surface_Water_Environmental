from fastapi import FastAPI

app = FastAPI(title="Digital Twin Backend")

@app.get("/")
def read_root():
    return {"message": "Hello from Digital Twin Backend on Cloud Run! System is running successfully."}
