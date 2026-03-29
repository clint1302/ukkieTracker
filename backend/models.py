from __future__ import annotations

from typing import Optional

from pydantic import BaseModel
from sqlalchemy import Integer, String
from sqlalchemy.orm import Mapped, mapped_column

from database import Base


class FeedEntry(Base):
    __tablename__ = "feed_entries"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    title: Mapped[str] = mapped_column(String, nullable=False)
    description: Mapped[Optional[str]] = mapped_column(String, nullable=True)
    photoUri: Mapped[Optional[str]] = mapped_column(String, nullable=True)
    dateTime: Mapped[str] = mapped_column(String, nullable=False)


# Pydantic schemas

class FeedEntryBase(BaseModel):
    title: str
    description: Optional[str] = None
    photoUri: Optional[str] = None
    dateTime: str


class FeedEntryCreate(FeedEntryBase):
    pass


class FeedEntryUpdate(FeedEntryBase):
    pass


class FeedEntryOut(FeedEntryBase):
    id: int

    model_config = {"from_attributes": True}
