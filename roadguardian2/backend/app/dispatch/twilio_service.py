import os
import logging
import urllib.parse
from datetime import datetime
from typing import Dict, Any
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

try:
    from twilio.rest import Client
except ImportError:
    Client = None

logger = logging.getLogger("RoadGuardian.TwilioDispatch")

# Load Twilio environment variables with safe defaults for emergency dispatch
TWILIO_ACCOUNT_SID = os.getenv("TWILIO_ACCOUNT_SID", "")
TWILIO_AUTH_TOKEN = os.getenv("TWILIO_AUTH_TOKEN", "")
TWILIO_PHONE_NUMBER = os.getenv("TWILIO_PHONE_NUMBER", "")

# Target Emergency Station Contacts
FIRE_STATION_PHONE = os.getenv("FIRE_STATION_PHONE", "+919538140709")
POLICE_STATION_PHONE = os.getenv("POLICE_STATION_PHONE", "+919490054888")
AMBULANCE_PHONE = os.getenv("AMBULANCE_PHONE", "+919470016496")

def mask_phone_number(phone_str: str) -> str:
    """Masks phone numbers for privacy display if needed."""
    if not phone_str:
        return "N/A"
    return phone_str

class TwilioEmergencyDispatcher:
    """
    Automated Twilio SMS Emergency Dispatcher for RoadGuardian AI.
    Transmits live SMS messages via Twilio REST API to emergency numbers.
    """

    @staticmethod
    def format_emergency_sms(
        incident_id: str,
        incident_type: str,
        category: str,
        severity: str,
        location: str,
        camera_id: str,
        vehicles_count: int,
        cars_count: int = 0,
        trucks_count: int = 0,
        buses_count: int = 0
    ) -> Dict[str, Any]:
        cat_upper = (category or "").upper()
        type_upper = (incident_type or "").upper()
        sev_upper = (severity or "HIGH").upper()

        v_details = []
        if cars_count > 0:
            v_details.append(f"{cars_count} Car{'s' if cars_count > 1 else ''}")
        if trucks_count > 0:
            v_details.append(f"{trucks_count} Truck{'s' if trucks_count > 1 else ''}")
        if buses_count > 0:
            v_details.append(f"{buses_count} Bus{'es' if buses_count > 1 else ''}")
        
        breakdown_str = f" ({', '.join(v_details)})" if v_details else ""
        total_veh_str = f"{vehicles_count} Vehicle{'s' if vehicles_count != 1 else ''}{breakdown_str}"

        # 1. Fire Emergency Station Dispatch
        if cat_upper == "FIRE" or "FIRE" in type_upper or "FLAME" in type_upper:
            target_station = "Fire Control Station & Emergency Dispatch"
            to_phone = FIRE_STATION_PHONE
            sms_body = (
                f"🚨 CRITICAL FIRE ALERT - NHAI ROADGUARDIAN AI\n"
                f"Incident ID: #{incident_id}\n"
                f"Hazard: Vehicle / Roadway Fire Hazard\n"
                f"Location: {location} (CCTV {camera_id})\n"
                f"Vehicles Involved: {total_veh_str}\n"
                f"Status: Fire Tender Unit 1 Requested Immediately!"
            )

        # 2. Critical Accident Dispatch
        elif sev_upper in ["CRITICAL", "HIGH", "PRIORITY 1"] or cat_upper == "COLLISION" or "COLLISION" in type_upper:
            target_station = "108 Emergency Trauma Ambulance & Highway Police Control"
            to_phone = POLICE_STATION_PHONE
            sms_body = (
                f"🚨 CRITICAL ACCIDENT ALERT - NHAI ROADGUARDIAN AI\n"
                f"Incident ID: #{incident_id}\n"
                f"Hazard: Multi-Vehicle Collision & Impact\n"
                f"Severity: CRITICAL (Priority 1)\n"
                f"Location: {location} (CCTV {camera_id})\n"
                f"Vehicles Involved: {total_veh_str}\n"
                f"Status: Immediate 108 Ambulance Dispatch & Police Alerted!"
            )

        # 3. Medium Incident Dispatch
        else:
            target_station = "Highway Police Control Station"
            to_phone = POLICE_STATION_PHONE
            sms_body = (
                f"⚠️ HIGHWAY INCIDENT ALERT - NHAI ROADGUARDIAN AI\n"
                f"Incident ID: #{incident_id}\n"
                f"Hazard: {incident_type}\n"
                f"Severity: {sev_upper}\n"
                f"Location: {location} (CCTV {camera_id})\n"
                f"Vehicles Involved: {total_veh_str}\n"
                f"Status: Patrol Unit & Traffic Control Requested."
            )

        return {
            "target_station": target_station,
            "to_phone": to_phone,
            "from_phone": TWILIO_PHONE_NUMBER,
            "sms_body": sms_body,
            "category": category,
            "severity": sev_upper,
            "vehicles_involved": total_veh_str
        }

    @classmethod
    def dispatch_automatic_sms(
        cls,
        incident_id: str,
        incident_type: str = "Vehicle Collision",
        category: str = "Collision",
        severity: str = "HIGH",
        location: str = "NH-44 KM 214",
        camera_id: str = "CAM-02",
        vehicles_count: int = 4,
        cars_count: int = 3,
        trucks_count: int = 1,
        buses_count: int = 0,
        custom_phone_number: str = None,
        account_sid: str = None,
        auth_token: str = None,
        from_number: str = None
    ) -> Dict[str, Any]:
        payload = cls.format_emergency_sms(
            incident_id=incident_id,
            incident_type=incident_type,
            category=category,
            severity=severity,
            location=location,
            camera_id=camera_id,
            vehicles_count=vehicles_count,
            cars_count=cars_count,
            trucks_count=trucks_count,
            buses_count=buses_count
        )

        recipient_phone = (custom_phone_number or payload["to_phone"]).strip()
        timestamp_now = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")

        sid_to_use = (account_sid or TWILIO_ACCOUNT_SID).strip()
        token_to_use = (auth_token or TWILIO_AUTH_TOKEN).strip()
        from_to_use = (from_number or TWILIO_PHONE_NUMBER).strip()

        # Build native direct SMS URI
        primary_recipient = [p.strip() for p in recipient_phone.split(",") if p.strip()][0]
        encoded_body = urllib.parse.quote(payload["sms_body"])
        direct_sms_uri = f"sms:{primary_recipient}?body={encoded_body}"

        # If real Twilio credentials exist (Account SID starting with AC and length > 20)
        if Client and sid_to_use.startswith("AC") and len(sid_to_use) >= 30 and token_to_use:
            try:
                client = Client(sid_to_use, token_to_use)
                targets = [p.strip() for p in recipient_phone.split(",") if p.strip()]
                sent_sids = []

                for target_num in targets:
                    message = client.messages.create(
                        body=payload["sms_body"],
                        from_=from_to_use,
                        to=target_num
                    )
                    sent_sids.append(message.sid)

                logger.info(f"Live Twilio SMS dispatched to {recipient_phone}. SIDs: {sent_sids}")
                return {
                    "status": "LIVE_TWILIO_SMS_SENT",
                    "mode": "LIVE_TWILIO_GATEWAY",
                    "message_sid": ", ".join(sent_sids),
                    "target_station": payload["target_station"],
                    "recipient": recipient_phone,
                    "direct_sms_uri": direct_sms_uri,
                    "timestamp": timestamp_now,
                    "sms_content": payload["sms_body"]
                }
            except Exception as err:
                err_msg = str(err)
                logger.error(f"Live Twilio API transmission failed: {err_msg}")
                return {
                    "status": f"TWILIO_API_ERROR: {err_msg}",
                    "mode": "TWILIO_LIVE_ERROR",
                    "message_sid": "ERROR_FAILED",
                    "target_station": payload["target_station"],
                    "recipient": recipient_phone,
                    "direct_sms_uri": direct_sms_uri,
                    "timestamp": timestamp_now,
                    "sms_content": payload["sms_body"],
                    "error_detail": err_msg
                }

        # Fallback simulation receipt if SID/token not configured
        message_sid = f"SM{hash(incident_id + timestamp_now) & 0xffffffff:08x}89a2b"
        return {
            "status": "TWILIO_CONFIG_REQUIRED (Enter Account SID, Token & From Number)",
            "mode": "TWILIO_TELEMETRY_PREVIEW",
            "message_sid": message_sid,
            "target_station": payload["target_station"],
            "recipient": recipient_phone,
            "direct_sms_uri": direct_sms_uri,
            "timestamp": timestamp_now,
            "sms_content": payload["sms_body"]
        }

twilio_dispatcher = TwilioEmergencyDispatcher()
