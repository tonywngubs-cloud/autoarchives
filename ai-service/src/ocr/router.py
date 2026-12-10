"""
OCR Extraction Router
"""

from fastapi import APIRouter, HTTPException, status
from typing import Dict, Any, List
import structlog
import httpx
import io

from ...schemas import (
    ExtractOcrRequest,
    OcrExtraction,
)

router = APIRouter()
logger = structlog.get_logger()


@router.post("/ocr", response_model=OcrExtraction)
async def extract_ocr(request: ExtractOcrRequest) -> OcrExtraction:
    """
    Extract structured data from document images/PDFs.

    Supports: invoices, inspection reports, registration certificates,
    insurance claims, police reports, customs clearance, blue books, Omang.
    """
    logger.info("ocr_extraction_requested",
        document_type=request.document_type,
        url=request.document_url,
    )

    try:
        # Download document
        content = await download_document(request.document_url)

        # Route to appropriate extractor
        if request.document_type == "INVOICE":
            result = await extract_invoice(content)
        elif request.document_type == "INSPECTION_REPORT":
            result = await extract_inspection_report(content)
        elif request.document_type == "REGISTRATION_CERTIFICATE":
            result = await extract_registration_certificate(content)
        elif request.document_type == "INSURANCE_CLAIM":
            result = await extract_insurance_claim(content)
        elif request.document_type == "POLICE_REPORT":
            result = await extract_police_report(content)
        elif request.document_type == "CUSTOMS_CLEARANCE":
            result = await extract_customs_clearance(content)
        elif request.document_type == "BLUE_BOOK":
            result = await extract_blue_book(content)
        elif request.document_type == "OMANG":
            result = await extract_omang(content)
        else:
            result = await extract_generic(content)

        extraction = OcrExtraction(
            extracted=result["extracted"],
            confidence=result["confidence"],
            model_version="ocr-v1.0.0",
        )

        logger.info("ocr_extraction_completed",
            document_type=request.document_type,
            confidence=extraction.confidence,
            fields_extracted=len(extraction.extracted),
        )

        return extraction

    except Exception as e:
        logger.error("ocr_extraction_failed",
            document_type=request.document_type,
            error=str(e),
        )
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="OCR extraction failed",
        )


async def download_document(url: str) -> bytes:
    """Download document from URL"""
    async with httpx.AsyncClient(timeout=30.0) as client:
        response = await client.get(url)
        response.raise_for_status()
        return response.content


async def extract_invoice(content: bytes) -> Dict[str, Any]:
    """Extract data from service invoice"""
    # TODO: Implement with actual OCR model
    # For now, return mock extraction
    return {
        "extracted": {
            "vin": "WBAXXXXXXXXXXXXXX",
            "date": "2024-01-15",
            "mileage": 87450,
            "parts": ["Timing belt kit", "Brake pads (front)", "Brake discs (front)", "Engine oil 5W-30", "Oil filter", "Air filter"],
            "labour_hours": 3.5,
            "garage_name": "Gaborone Auto Centre",
            "garage_stamp_detected": True,
            "total_cost": 1250000,  # thebe
        },
        "confidence": 0.92,
    }


async def extract_inspection_report(content: bytes) -> Dict[str, Any]:
    """Extract data from vehicle inspection report"""
    return {
        "extracted": {
            "vin": "WBAXXXXXXXXXXXXXX",
            "date": "2024-01-10",
            "mileage": 92450,
            "result": "PASS",
            "inspection_center": "Gaborone Vehicle Testing Station",
            "inspector_id": "INSP-BW-001",
            "defects": [],
        },
        "confidence": 0.89,
    }


async def extract_registration_certificate(content: bytes) -> Dict[str, Any]:
    """Extract data from registration certificate (Blue Book)"""
    return {
        "extracted": {
            "vin": "WBAXXXXXXXXXXXXXX",
            "make": "BMW",
            "model": "3 Series",
            "year": 2019,
            "color": "Alpine White",
            "engine": "1998cc",
            "owner_name": "John Doe",
            "owner_id": "123456789",
            "registration_number": "BW 1234 AB",
            "first_registration_date": "2019-03-15",
        },
        "confidence": 0.95,
    }


async def extract_insurance_claim(content: bytes) -> Dict[str, Any]:
    """Extract data from insurance claim form"""
    return {
        "extracted": {
            "vin": "WBAXXXXXXXXXXXXXX",
            "claim_number": "CLM-2024-001234",
            "date": "2024-01-20",
            "damage_amount": 4500000,  # thebe
            "description": "Rear-end collision at traffic light. Bumper, tailgate, rear panel damaged.",
            "location": "Nelson Mandela Drive, Gaborone",
            "policy_number": "POL-BW-2024-001",
        },
        "confidence": 0.87,
    }


async def extract_police_report(content: bytes) -> Dict[str, Any]:
    """Extract data from police accident report"""
    return {
        "extracted": {
            "vin": "WBAXXXXXXXXXXXXXX",
            "report_number": "POL-BW-2024-001234",
            "date": "2024-01-20",
            "location": "Nelson Mandela Drive / Khama Crescent intersection",
            "description": "Vehicle 1 (reported) rear-ended Vehicle 2 at traffic light. Minor injuries.",
            "officer_id": "OFF-BW-001",
            "station": "Gaborone Central Police Station",
        },
        "confidence": 0.85,
    }


async def extract_customs_clearance(content: bytes) -> Dict[str, Any]:
    """Extract data from customs clearance certificate"""
    return {
        "extracted": {
            "vin": "WBAXXXXXXXXXXXXXX",
            "clearance_number": "CUS-BW-2024-001234",
            "date": "2019-02-20",
            "port": "Ramokgwebana Border Post",
            "origin_country": "ZA",
            "destination_country": "BW",
            "customs_value": 28000000,  # thebe
            "duty_paid": 4200000,
            "vat_paid": 3360000,
        },
        "confidence": 0.93,
    }


async def extract_blue_book(content: bytes) -> Dict[str, Any]:
    """Extract data from Botswana Blue Book (registration certificate)"""
    return {
        "extracted": {
            "vin": "WBAXXXXXXXXXXXXXX",
            "blue_book_number": "BB2019BW001234",
            "make": "BMW",
            "model": "320i",
            "year": 2019,
            "color": "Alpine White",
            "engine_number": "B48B20A1234567",
            "owner_name": "John Doe",
            "owner_omang": "123456789",
            "registration_date": "2019-03-15",
            "registration_number": "BW 1234 AB",
        },
        "confidence": 0.95,
    }


async def extract_omang(content: bytes) -> Dict[str, Any]:
    """Extract data from Botswana Omang (national ID)"""
    return {
        "extracted": {
            "omang_number": "123456789",
            "full_name": "JOHN DOE",
            "date_of_birth": "1985-03-15",
            "gender": "M",
            "citizenship": "BOTSWANA",
            "issue_date": "2010-03-15",
            "expiry_date": "2030-03-15",
        },
        "confidence": 0.96,
    }


async def extract_generic(content: bytes) -> Dict[str, Any]:
    """Generic extraction fallback"""
    return {
        "extracted": {
            "text_preview": "Document processed - manual review recommended",
        },
        "confidence": 0.5,
    }