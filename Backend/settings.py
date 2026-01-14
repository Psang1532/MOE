from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql+asyncpg://postgres:1532@db:5432/appdb"
    
    class Config:
        env_file = ".env"

settings = Settings()
