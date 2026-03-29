from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from database import get_session
from models import FeedEntry, FeedEntryCreate, FeedEntryOut, FeedEntryUpdate

router = APIRouter(prefix="/entries", tags=["entries"])


@router.get("/", response_model=List[FeedEntryOut])
async def get_entries(session: AsyncSession = Depends(get_session)):
    result = await session.execute(
        select(FeedEntry).order_by(FeedEntry.dateTime.desc())
    )
    return result.scalars().all()


@router.post("/", response_model=FeedEntryOut, status_code=status.HTTP_201_CREATED)
async def create_entry(body: FeedEntryCreate, session: AsyncSession = Depends(get_session)):
    entry = FeedEntry(**body.model_dump())
    session.add(entry)
    await session.commit()
    await session.refresh(entry)
    return entry


@router.put("/{entry_id}", response_model=FeedEntryOut)
async def update_entry(
    entry_id: int,
    body: FeedEntryUpdate,
    session: AsyncSession = Depends(get_session),
):
    result = await session.execute(select(FeedEntry).where(FeedEntry.id == entry_id))
    entry = result.scalar_one_or_none()
    if entry is None:
        raise HTTPException(status_code=404, detail="Entry not found")

    for field, value in body.model_dump().items():
        setattr(entry, field, value)

    await session.commit()
    await session.refresh(entry)
    return entry


@router.delete("/{entry_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_entry(entry_id: int, session: AsyncSession = Depends(get_session)):
    result = await session.execute(select(FeedEntry).where(FeedEntry.id == entry_id))
    entry = result.scalar_one_or_none()
    if entry is None:
        raise HTTPException(status_code=404, detail="Entry not found")

    await session.delete(entry)
    await session.commit()
