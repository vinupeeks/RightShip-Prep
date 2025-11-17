import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    Alert
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';

// Import the enhanced Modal Component
import QuestionGuideModal from './QuestionGuideModal';

// questions-data.json (or add this to your existing file)
const COMPREHENSIVE_QUESTIONS_DATA = {
    "success": true,
    "message": "success",
    "chapters": [
        { "id": 2, "chapter_no": "2", "name": "Certification and personnel management" },
        { "id": 6, "chapter_no": "6", "name": "Ship's Structure" }
    ],
    "chapter": {
        "id": 2,
        "chapter_no": "2",
        "name": "Certification and personnel management",
        "category": "RISQ Checklist"
    },
    "summary": {
        "totalQuestions": 9,
        "completedCount": 3,
        "inprogressCount": 2,
        "pendingCount": 4,
        "completedPercent": 33.3
    },
    "data": [
        {
            "id": 244,
            "chapter_id": 2,
            "question_no": "2.2",
            "short_question": null,
            "question": "Has the vessel been provided with certificates of financial security for seafarers? (M)",
            "guide": "<div style=\"font-family: 'Segoe UI', Roboto, sans-serif; line-height:1.8; color:#2c3e50; border-radius:16px;\">\n\n  <h2 style=\"color:#0d47a1; margin-bottom:16px;\">⚠️ Record a N/C if:</h2>\n  <ul style=\"font-size:16px; padding-left:24px; margin-bottom:28px;\">\n    <li style=\"margin-bottom:10px;\"><strong style=\"color:#c62828;\">❌ Two or more consecutive violations</strong> by any seafarer on board</li>\n    <li style=\"margin-bottom:10px;\"><strong style=\"color:#c62828;\">📉 Vessel’s manager not informed</strong> at least monthly of compliance levels</li>\n    <li style=\"margin-bottom:10px;\"><strong style=\"color:#c62828;\">📑 Work hour records not in ILO format</strong></li>\n  </ul>\n\n  <h3 style=\"color:#1b5e20; margin-bottom:12px;\">🕐 Hours of Rest</h3>\n  <ul style=\"margin-bottom:28px; padding-left:24px;\">\n    <li>⏰ <strong>10 hours in 24 hours</strong> (one block ≥ 6 hours)</li>\n    <li>📅 <strong>77 hours in 7 days</strong></li>\n  </ul>\n\n  <h3 style=\"color:#4a148c; margin-bottom:12px;\">📝 Record Keeping</h3>\n  <p style=\"margin-bottom:24px;\">\n    Maintain <strong>daily rest logs</strong> for every seafarer. Records should highlight <em>deviations</em> and be available for inspection at all times.\n  </p>\n\n  <h3 style=\"color:#e65100; margin-bottom:12px;\">🔥 Drills</h3>\n  <p style=\"margin-bottom:24px;\">\n    Fire and emergency drills must be carried out without causing <strong>undue fatigue</strong> or disrupting rest periods significantly.\n  </p>\n\n  <h3 style=\"color:#2e7d32; margin-bottom:12px;\">📊 System Requirements</h3>\n  <ol style=\"padding-left:28px; margin-bottom:28px;\">\n    <li style=\"margin-bottom:8px;\">📘 Follow ILO guidelines</li>\n    <li style=\"margin-bottom:8px;\">🔒 Keep records tamper-proof</li>\n    <li style=\"margin-bottom:8px;\">✍️ Endorse by seafarer & master</li>\n    <li style=\"margin-bottom:8px;\">📤 Provide copy on request</li>\n  </ol>\n\n  <h3 style=\"color:#37474f; margin-bottom:12px;\">📌 Key Reminders</h3>\n  <ul style=\"padding-left:24px; margin-bottom:20px;\">\n    <li style=\"margin-bottom:8px;\">🚨 <strong>No rest → Safety risk → N/C</strong></li>\n    <li style=\"margin-bottom:8px;\">🧑‍✈️ Inform managers monthly</li>\n    <li style=\"margin-bottom:8px;\">💡 Use digital tracking when possible</li>\n  </ul>\n\n  <p style=\"font-size:14px; color:#666; text-align:center; margin-top:32px;\">\n    <em>(Based on IMO/ILO guidelines for hours of work & rest, 1999)</em>\n  </p>\n</div>\n",
            "general_notes": "<div style=\"font-family: 'Segoe UI', Roboto, sans-serif; line-height:1.8; color:#263238; background:#fafafa; padding:24px; border-radius:16px;\">\n  <h2 style=\"margin:0 0 12px; color:#0d47a1;\">📝 General Notes – Hours of Rest</h2>\n  <p style=\"margin:0 0 18px; color:#455a64;\">\n    Purpose: <strong>Ensure crew rest complies with ILO/IMO requirements to prevent fatigue and N/Cs.</strong>\n  </p>\n\n  <h3 style=\"margin:18px 0 10px; color:#00695c;\">Scope</h3>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>Applies to: <strong>All seafarers on board</strong></li>\n    <li>Vessel: <strong>MV Example</strong></li>\n    <li>Effective: <strong>2025-09-09</strong></li>\n  </ul>\n\n  <h3 style=\"margin:18px 0 10px; color:#4a148c;\">Key Points</h3>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>• Minimum <strong>10 hours rest in any 24h</strong> (one block ≥ 6h; max 14h gap)</li>\n    <li>• Minimum <strong>77 hours rest in 7 days</strong></li>\n    <li>• Maintain daily rest logs; highlight deviations and corrective actions</li>\n  </ul>\n\n  <h3 style=\"margin:18px 0 10px; color:#e65100;\">Do / Don’t</h3>\n  <ul style=\"padding-left:22px; margin:0 0 6px;\">\n    <li>✅ Plan watches to protect mandatory rest</li>\n    <li>✅ Use digital logs; verify totals before sign-off</li>\n  </ul>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>🚫 Don’t schedule drills that cause avoidable rest disturbance</li>\n    <li>🚫 Don’t leave monthly compliance reporting to the last minute</li>\n  </ul>\n\n  <h3 style=\"margin:18px 0 10px; color:#2e7d32;\">Evidence / Records</h3>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>• Signed daily Hours-of-Rest records (crew & master)</li>\n    <li>• Monthly compliance summary sent to vessel manager</li>\n  </ul>\n\n  <h3 style=\"margin:18px 0 10px; color:#37474f;\">Red Flags</h3>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>⚠️ Two+ consecutive violations by any seafarer</li>\n    <li>⚠️ Records not aligned to ILO format / missing endorsements</li>\n  </ul>\n\n  <div style=\"margin-top:22px; padding:14px 16px; background:#e3f2fd; border-left:4px solid #1976d2; border-radius:8px;\">\n    <strong>Note:</strong> If on-call rest is disturbed, allocate <em>compensatory rest</em> at the earliest safe opportunity.\n  </div>\n\n  <p style=\"font-size:13px; color:#607d8b; margin-top:18px;\">\n    Owner: <strong>HSE Lead</strong> • Last updated: <strong>2025-09-09</strong>\n  </p>\n</div>\n",
            "findings": "<div style=\"font-family:'Segoe UI', Roboto, sans-serif; line-height:1.8; color:#263238; background:#fff; padding:32px; border-radius:12px; width:100%; box-sizing:border-box; border:1px solid #e0e0e0;\">\n\n  <h2 style=\"margin:0 0 18px; color:#0d47a1; font-size:22px; border-bottom:2px solid #bbdefb; padding-bottom:8px;\">\n    ✅ Findings — Class Survey Status & Statutory Certificates\n  </h2>\n\n  <!-- Quick Summary -->\n  <div style=\"display:flex; flex-wrap:wrap; gap:12px; margin:0 0 18px;\">\n    <span style=\"background:#e3f2fd; color:#0d47a1; padding:6px 10px; border-radius:20px; font-size:13px;\">\n      Latest Class Status: <strong>{{CLASS_STATUS_DATE}}</strong>\n    </span>\n    <span style=\"background:#e8f5e9; color:#1b5e20; padding:6px 10px; border-radius:20px; font-size:13px;\">\n      All Certificates Valid: <strong>{{YES_NO}}</strong>\n    </span>\n    <span style=\"background:#fff3e0; color:#e65100; padding:6px 10px; border-radius:20px; font-size:13px;\">\n      CoC / Recs Open: <strong>{{COUNT}}</strong>\n    </span>\n    <span style=\"background:#ede7f6; color:#4a148c; padding:6px 10px; border-radius:20px; font-size:13px;\">\n      Overdue Surveys: <strong>{{0_OR_COUNT}}</strong>\n    </span>\n  </div>\n\n  <!-- Key Positive Notes -->\n  <h3 style=\"color:#2e7d32; margin:16px 0 8px;\">✔ Highlights</h3>\n  <ul style=\"margin:0 0 18px; padding-left:22px; font-size:15px;\">\n    <li>Class Survey Status document is present and <strong>current</strong> as of {{CLASS_STATUS_DATE}}.</li>\n    <li>Core statutory set (LL, SEC, SRC, SMC, ISSC, MLC, IOPP, IAPP) appears <strong>valid</strong> with clear issue/expiry.</li>\n    <li>PMS reminders configured at <strong>T–90 / T–60 / T–30</strong> for upcoming surveys.</li>\n  </ul>\n\n  <!-- Deviations / Observations -->\n  <h3 style=\"color:#b71c1c; margin:8px 0 8px;\">⚠ Ob\n",

            "chapter": {
                "chapter_no": "2"
            },
            "training": {
                "id": 20,
                "question_id": 244,
                "status": "INPROGRESS",
                "guide_read": "COMPLETED",
                "general_notes_read": "COMPLETED",
                "operator_procedures_read": "INPROGRESS",
                "ship_notes_read": "PENDING",
            },
            "ship_note": null,
            "operator_procedure": null,
            "ship_notes": null
        },
        {
            "id": 246,
            "chapter_id": 2,
            "question_no": "2.4",
            "short_question": null,
            "question": "Is the vessel’s manning in compliance with the Safe Manning Certificate? (V)",
            "guide": "<div style=\"font-family: 'Segoe UI', Roboto, sans-serif; line-height:1.8; color:#2c3e50; border-radius:16px;\">\n\n  <h2 style=\"color:#0d47a1; margin-bottom:16px;\">⚠️ Record a N/C if:</h2>\n  <ul style=\"font-size:16px; padding-left:24px; margin-bottom:28px;\">\n    <li style=\"margin-bottom:10px;\"><strong style=\"color:#c62828;\">❌ Two or more consecutive violations</strong> by any seafarer on board</li>\n    <li style=\"margin-bottom:10px;\"><strong style=\"color:#c62828;\">📉 Vessel’s manager not informed</strong> at least monthly of compliance levels</li>\n    <li style=\"margin-bottom:10px;\"><strong style=\"color:#c62828;\">📑 Work hour records not in ILO format</strong></li>\n  </ul>\n\n  <h3 style=\"color:#1b5e20; margin-bottom:12px;\">🕐 Hours of Rest</h3>\n  <ul style=\"margin-bottom:28px; padding-left:24px;\">\n    <li>⏰ <strong>10 hours in 24 hours</strong> (one block ≥ 6 hours)</li>\n    <li>📅 <strong>77 hours in 7 days</strong></li>\n  </ul>\n\n  <h3 style=\"color:#4a148c; margin-bottom:12px;\">📝 Record Keeping</h3>\n  <p style=\"margin-bottom:24px;\">\n    Maintain <strong>daily rest logs</strong> for every seafarer. Records should highlight <em>deviations</em> and be available for inspection at all times.\n  </p>\n\n  <h3 style=\"color:#e65100; margin-bottom:12px;\">🔥 Drills</h3>\n  <p style=\"margin-bottom:24px;\">\n    Fire and emergency drills must be carried out without causing <strong>undue fatigue</strong> or disrupting rest periods significantly.\n  </p>\n\n  <h3 style=\"color:#2e7d32; margin-bottom:12px;\">📊 System Requirements</h3>\n  <ol style=\"padding-left:28px; margin-bottom:28px;\">\n    <li style=\"margin-bottom:8px;\">📘 Follow ILO guidelines</li>\n    <li style=\"margin-bottom:8px;\">🔒 Keep records tamper-proof</li>\n    <li style=\"margin-bottom:8px;\">✍️ Endorse by seafarer & master</li>\n    <li style=\"margin-bottom:8px;\">📤 Provide copy on request</li>\n  </ol>\n\n  <h3 style=\"color:#37474f; margin-bottom:12px;\">📌 Key Reminders</h3>\n  <ul style=\"padding-left:24px; margin-bottom:20px;\">\n    <li style=\"margin-bottom:8px;\">🚨 <strong>No rest → Safety risk → N/C</strong></li>\n    <li style=\"margin-bottom:8px;\">🧑‍✈️ Inform managers monthly</li>\n    <li style=\"margin-bottom:8px;\">💡 Use digital tracking when possible</li>\n  </ul>\n\n  <p style=\"font-size:14px; color:#666; text-align:center; margin-top:32px;\">\n    <em>(Based on IMO/ILO guidelines for hours of work & rest, 1999)</em>\n  </p>\n</div>\n",
            "general_notes": "<div style=\"font-family: 'Segoe UI', Roboto, sans-serif; line-height:1.8; color:#263238; background:#fafafa; padding:24px; border-radius:16px;\">\n  <h2 style=\"margin:0 0 12px; color:#0d47a1;\">📝 General Notes – Hours of Rest</h2>\n  <p style=\"margin:0 0 18px; color:#455a64;\">\n    Purpose: <strong>Ensure crew rest complies with ILO/IMO requirements to prevent fatigue and N/Cs.</strong>\n  </p>\n\n  <h3 style=\"margin:18px 0 10px; color:#00695c;\">Scope</h3>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>Applies to: <strong>All seafarers on board</strong></li>\n    <li>Vessel: <strong>MV Example</strong></li>\n    <li>Effective: <strong>2025-09-09</strong></li>\n  </ul>\n\n  <h3 style=\"margin:18px 0 10px; color:#4a148c;\">Key Points</h3>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>• Minimum <strong>10 hours rest in any 24h</strong> (one block ≥ 6h; max 14h gap)</li>\n    <li>• Minimum <strong>77 hours rest in 7 days</strong></li>\n    <li>• Maintain daily rest logs; highlight deviations and corrective actions</li>\n  </ul>\n\n  <h3 style=\"margin:18px 0 10px; color:#e65100;\">Do / Don’t</h3>\n  <ul style=\"padding-left:22px; margin:0 0 6px;\">\n    <li>✅ Plan watches to protect mandatory rest</li>\n    <li>✅ Use digital logs; verify totals before sign-off</li>\n  </ul>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>🚫 Don’t schedule drills that cause avoidable rest disturbance</li>\n    <li>🚫 Don’t leave monthly compliance reporting to the last minute</li>\n  </ul>\n\n  <h3 style=\"margin:18px 0 10px; color:#2e7d32;\">Evidence / Records</h3>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>• Signed daily Hours-of-Rest records (crew & master)</li>\n    <li>• Monthly compliance summary sent to vessel manager</li>\n  </ul>\n\n  <h3 style=\"margin:18px 0 10px; color:#37474f;\">Red Flags</h3>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>⚠️ Two+ consecutive violations by any seafarer</li>\n    <li>⚠️ Records not aligned to ILO format / missing endorsements</li>\n  </ul>\n\n  <div style=\"margin-top:22px; padding:14px 16px; background:#e3f2fd; border-left:4px solid #1976d2; border-radius:8px;\">\n    <strong>Note:</strong> If on-call rest is disturbed, allocate <em>compensatory rest</em> at the earliest safe opportunity.\n  </div>\n\n  <p style=\"font-size:13px; color:#607d8b; margin-top:18px;\">\n    Owner: <strong>HSE Lead</strong> • Last updated: <strong>2025-09-09</strong>\n  </p>\n</div>\n",
            "findings": "<div style=\"font-family:'Segoe UI', Roboto, sans-serif; line-height:1.8; color:#263238; background:#fff; padding:32px; border-radius:12px; width:100%; box-sizing:border-box; border:1px solid #e0e0e0;\">\n\n  <h2 style=\"margin:0 0 18px; color:#0d47a1; font-size:22px; border-bottom:2px solid #bbdefb; padding-bottom:8px;\">\n    ✅ Findings — Class Survey Status & Statutory Certificates\n  </h2>\n\n  <!-- Quick Summary -->\n  <div style=\"display:flex; flex-wrap:wrap; gap:12px; margin:0 0 18px;\">\n    <span style=\"background:#e3f2fd; color:#0d47a1; padding:6px 10px; border-radius:20px; font-size:13px;\">\n      Latest Class Status: <strong>{{CLASS_STATUS_DATE}}</strong>\n    </span>\n    <span style=\"background:#e8f5e9; color:#1b5e20; padding:6px 10px; border-radius:20px; font-size:13px;\">\n      All Certificates Valid: <strong>{{YES_NO}}</strong>\n    </span>\n    <span style=\"background:#fff3e0; color:#e65100; padding:6px 10px; border-radius:20px; font-size:13px;\">\n      CoC / Recs Open: <strong>{{COUNT}}</strong>\n    </span>\n    <span style=\"background:#ede7f6; color:#4a148c; padding:6px 10px; border-radius:20px; font-size:13px;\">\n      Overdue Surveys: <strong>{{0_OR_COUNT}}</strong>\n    </span>\n  </div>\n\n  <!-- Key Positive Notes -->\n  <h3 style=\"color:#2e7d32; margin:16px 0 8px;\">✔ Highlights</h3>\n  <ul style=\"margin:0 0 18px; padding-left:22px; font-size:15px;\">\n    <li>Class Survey Status document is present and <strong>current</strong> as of {{CLASS_STATUS_DATE}}.</li>\n    <li>Core statutory set (LL, SEC, SRC, SMC, ISSC, MLC, IOPP, IAPP) appears <strong>valid</strong> with clear issue/expiry.</li>\n    <li>PMS reminders configured at <strong>T–90 / T–60 / T–30</strong> for upcoming surveys.</li>\n  </ul>\n\n  <!-- Deviations / Observations -->\n  <h3 style=\"color:#b71c1c; margin:8px 0 8px;\">⚠ Ob\n",
            "chapter": {
                "chapter_no": "2"
            },
            "training": {
                "id": 20,
                "question_id": 244,
                "status": "INPROGRESS",
                "guide_read": "COMPLETED",
                "general_notes_read": "COMPLETED",
                "operator_procedures_read": "INPROGRESS",
                "ship_notes_read": "PENDING",
            },
            "ship_note": null,
            "operator_procedure": null,
            "ship_notes": null
        },
        {
            "id": 255,
            "chapter_id": 2,
            "question_no": "2.13",
            "short_question": null,
            "question": "Is the officer matrix accurately completed and does it reflect the information on officers and engineers on board the vessel at the time of inspection? (V)",
            "guide": "<div style=\"font-family: 'Segoe UI', Roboto, sans-serif; line-height:1.8; color:#2c3e50; border-radius:16px;\">\n\n  <h2 style=\"color:#0d47a1; margin-bottom:16px;\">⚠️ Record a N/C if:</h2>\n  <ul style=\"font-size:16px; padding-left:24px; margin-bottom:28px;\">\n    <li style=\"margin-bottom:10px;\"><strong style=\"color:#c62828;\">❌ Two or more consecutive violations</strong> by any seafarer on board</li>\n    <li style=\"margin-bottom:10px;\"><strong style=\"color:#c62828;\">📉 Vessel’s manager not informed</strong> at least monthly of compliance levels</li>\n    <li style=\"margin-bottom:10px;\"><strong style=\"color:#c62828;\">📑 Work hour records not in ILO format</strong></li>\n  </ul>\n\n  <h3 style=\"color:#1b5e20; margin-bottom:12px;\">🕐 Hours of Rest</h3>\n  <ul style=\"margin-bottom:28px; padding-left:24px;\">\n    <li>⏰ <strong>10 hours in 24 hours</strong> (one block ≥ 6 hours)</li>\n    <li>📅 <strong>77 hours in 7 days</strong></li>\n  </ul>\n\n  <h3 style=\"color:#4a148c; margin-bottom:12px;\">📝 Record Keeping</h3>\n  <p style=\"margin-bottom:24px;\">\n    Maintain <strong>daily rest logs</strong> for every seafarer. Records should highlight <em>deviations</em> and be available for inspection at all times.\n  </p>\n\n  <h3 style=\"color:#e65100; margin-bottom:12px;\">🔥 Drills</h3>\n  <p style=\"margin-bottom:24px;\">\n    Fire and emergency drills must be carried out without causing <strong>undue fatigue</strong> or disrupting rest periods significantly.\n  </p>\n\n  <h3 style=\"color:#2e7d32; margin-bottom:12px;\">📊 System Requirements</h3>\n  <ol style=\"padding-left:28px; margin-bottom:28px;\">\n    <li style=\"margin-bottom:8px;\">📘 Follow ILO guidelines</li>\n    <li style=\"margin-bottom:8px;\">🔒 Keep records tamper-proof</li>\n    <li style=\"margin-bottom:8px;\">✍️ Endorse by seafarer & master</li>\n    <li style=\"margin-bottom:8px;\">📤 Provide copy on request</li>\n  </ol>\n\n  <h3 style=\"color:#37474f; margin-bottom:12px;\">📌 Key Reminders</h3>\n  <ul style=\"padding-left:24px; margin-bottom:20px;\">\n    <li style=\"margin-bottom:8px;\">🚨 <strong>No rest → Safety risk → N/C</strong></li>\n    <li style=\"margin-bottom:8px;\">🧑‍✈️ Inform managers monthly</li>\n    <li style=\"margin-bottom:8px;\">💡 Use digital tracking when possible</li>\n  </ul>\n\n  <p style=\"font-size:14px; color:#666; text-align:center; margin-top:32px;\">\n    <em>(Based on IMO/ILO guidelines for hours of work & rest, 1999)</em>\n  </p>\n</div>\n",
            "general_notes": "<div style=\"font-family: 'Segoe UI', Roboto, sans-serif; line-height:1.8; color:#263238; background:#fafafa; padding:24px; border-radius:16px;\">\n  <h2 style=\"margin:0 0 12px; color:#0d47a1;\">📝 General Notes – Hours of Rest</h2>\n  <p style=\"margin:0 0 18px; color:#455a64;\">\n    Purpose: <strong>Ensure crew rest complies with ILO/IMO requirements to prevent fatigue and N/Cs.</strong>\n  </p>\n\n  <h3 style=\"margin:18px 0 10px; color:#00695c;\">Scope</h3>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>Applies to: <strong>All seafarers on board</strong></li>\n    <li>Vessel: <strong>MV Example</strong></li>\n    <li>Effective: <strong>2025-09-09</strong></li>\n  </ul>\n\n  <h3 style=\"margin:18px 0 10px; color:#4a148c;\">Key Points</h3>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>• Minimum <strong>10 hours rest in any 24h</strong> (one block ≥ 6h; max 14h gap)</li>\n    <li>• Minimum <strong>77 hours rest in 7 days</strong></li>\n    <li>• Maintain daily rest logs; highlight deviations and corrective actions</li>\n  </ul>\n\n  <h3 style=\"margin:18px 0 10px; color:#e65100;\">Do / Don’t</h3>\n  <ul style=\"padding-left:22px; margin:0 0 6px;\">\n    <li>✅ Plan watches to protect mandatory rest</li>\n    <li>✅ Use digital logs; verify totals before sign-off</li>\n  </ul>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>🚫 Don’t schedule drills that cause avoidable rest disturbance</li>\n    <li>🚫 Don’t leave monthly compliance reporting to the last minute</li>\n  </ul>\n\n  <h3 style=\"margin:18px 0 10px; color:#2e7d32;\">Evidence / Records</h3>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>• Signed daily Hours-of-Rest records (crew & master)</li>\n    <li>• Monthly compliance summary sent to vessel manager</li>\n  </ul>\n\n  <h3 style=\"margin:18px 0 10px; color:#37474f;\">Red Flags</h3>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>⚠️ Two+ consecutive violations by any seafarer</li>\n    <li>⚠️ Records not aligned to ILO format / missing endorsements</li>\n  </ul>\n\n  <div style=\"margin-top:22px; padding:14px 16px; background:#e3f2fd; border-left:4px solid #1976d2; border-radius:8px;\">\n    <strong>Note:</strong> If on-call rest is disturbed, allocate <em>compensatory rest</em> at the earliest safe opportunity.\n  </div>\n\n  <p style=\"font-size:13px; color:#607d8b; margin-top:18px;\">\n    Owner: <strong>HSE Lead</strong> • Last updated: <strong>2025-09-09</strong>\n  </p>\n</div>\n",
            "findings": "<div style=\"font-family:'Segoe UI', Roboto, sans-serif; line-height:1.8; color:#263238; background:#fff; padding:32px; border-radius:12px; width:100%; box-sizing:border-box; border:1px solid #e0e0e0;\">\n\n  <h2 style=\"margin:0 0 18px; color:#0d47a1; font-size:22px; border-bottom:2px solid #bbdefb; padding-bottom:8px;\">\n    ✅ Findings — Class Survey Status & Statutory Certificates\n  </h2>\n\n  <!-- Quick Summary -->\n  <div style=\"display:flex; flex-wrap:wrap; gap:12px; margin:0 0 18px;\">\n    <span style=\"background:#e3f2fd; color:#0d47a1; padding:6px 10px; border-radius:20px; font-size:13px;\">\n      Latest Class Status: <strong>{{CLASS_STATUS_DATE}}</strong>\n    </span>\n    <span style=\"background:#e8f5e9; color:#1b5e20; padding:6px 10px; border-radius:20px; font-size:13px;\">\n      All Certificates Valid: <strong>{{YES_NO}}</strong>\n    </span>\n    <span style=\"background:#fff3e0; color:#e65100; padding:6px 10px; border-radius:20px; font-size:13px;\">\n      CoC / Recs Open: <strong>{{COUNT}}</strong>\n    </span>\n    <span style=\"background:#ede7f6; color:#4a148c; padding:6px 10px; border-radius:20px; font-size:13px;\">\n      Overdue Surveys: <strong>{{0_OR_COUNT}}</strong>\n    </span>\n  </div>\n\n  <!-- Key Positive Notes -->\n  <h3 style=\"color:#2e7d32; margin:16px 0 8px;\">✔ Highlights</h3>\n  <ul style=\"margin:0 0 18px; padding-left:22px; font-size:15px;\">\n    <li>Class Survey Status document is present and <strong>current</strong> as of {{CLASS_STATUS_DATE}}.</li>\n    <li>Core statutory set (LL, SEC, SRC, SMC, ISSC, MLC, IOPP, IAPP) appears <strong>valid</strong> with clear issue/expiry.</li>\n    <li>PMS reminders configured at <strong>T–90 / T–60 / T–30</strong> for upcoming surveys.</li>\n  </ul>\n\n  <!-- Deviations / Observations -->\n  <h3 style=\"color:#b71c1c; margin:8px 0 8px;\">⚠ Ob\n",
            "chapter": {
                "chapter_no": "2"
            },
            "training": {
                "id": 20,
                "question_id": 244,
                "status": "INPROGRESS",
                "guide_read": "COMPLETED",
                "general_notes_read": "COMPLETED",
                "operator_procedures_read": "INPROGRESS",
                "ship_notes_read": "PENDING",
            },
            "ship_note": null,
            "operator_procedure": null,
            "ship_notes": null
        },
        {
            "id": 257,
            "chapter_id": 2,
            "question_no": "2.15",
            "short_question": null,
            "question": "Does the ship’s manager provide value-added training courses beyond the STCW to its on-board officers? (V)",
            "guide": "<div style=\"font-family: 'Segoe UI', Roboto, sans-serif; line-height:1.8; color:#2c3e50; border-radius:16px;\">\n\n  <h2 style=\"color:#0d47a1; margin-bottom:16px;\">⚠️ Record a N/C if:</h2>\n  <ul style=\"font-size:16px; padding-left:24px; margin-bottom:28px;\">\n    <li style=\"margin-bottom:10px;\"><strong style=\"color:#c62828;\">❌ Two or more consecutive violations</strong> by any seafarer on board</li>\n    <li style=\"margin-bottom:10px;\"><strong style=\"color:#c62828;\">📉 Vessel’s manager not informed</strong> at least monthly of compliance levels</li>\n    <li style=\"margin-bottom:10px;\"><strong style=\"color:#c62828;\">📑 Work hour records not in ILO format</strong></li>\n  </ul>\n\n  <h3 style=\"color:#1b5e20; margin-bottom:12px;\">🕐 Hours of Rest</h3>\n  <ul style=\"margin-bottom:28px; padding-left:24px;\">\n    <li>⏰ <strong>10 hours in 24 hours</strong> (one block ≥ 6 hours)</li>\n    <li>📅 <strong>77 hours in 7 days</strong></li>\n  </ul>\n\n  <h3 style=\"color:#4a148c; margin-bottom:12px;\">📝 Record Keeping</h3>\n  <p style=\"margin-bottom:24px;\">\n    Maintain <strong>daily rest logs</strong> for every seafarer. Records should highlight <em>deviations</em> and be available for inspection at all times.\n  </p>\n\n  <h3 style=\"color:#e65100; margin-bottom:12px;\">🔥 Drills</h3>\n  <p style=\"margin-bottom:24px;\">\n    Fire and emergency drills must be carried out without causing <strong>undue fatigue</strong> or disrupting rest periods significantly.\n  </p>\n\n  <h3 style=\"color:#2e7d32; margin-bottom:12px;\">📊 System Requirements</h3>\n  <ol style=\"padding-left:28px; margin-bottom:28px;\">\n    <li style=\"margin-bottom:8px;\">📘 Follow ILO guidelines</li>\n    <li style=\"margin-bottom:8px;\">🔒 Keep records tamper-proof</li>\n    <li style=\"margin-bottom:8px;\">✍️ Endorse by seafarer & master</li>\n    <li style=\"margin-bottom:8px;\">📤 Provide copy on request</li>\n  </ol>\n\n  <h3 style=\"color:#37474f; margin-bottom:12px;\">📌 Key Reminders</h3>\n  <ul style=\"padding-left:24px; margin-bottom:20px;\">\n    <li style=\"margin-bottom:8px;\">🚨 <strong>No rest → Safety risk → N/C</strong></li>\n    <li style=\"margin-bottom:8px;\">🧑‍✈️ Inform managers monthly</li>\n    <li style=\"margin-bottom:8px;\">💡 Use digital tracking when possible</li>\n  </ul>\n\n  <p style=\"font-size:14px; color:#666; text-align:center; margin-top:32px;\">\n    <em>(Based on IMO/ILO guidelines for hours of work & rest, 1999)</em>\n  </p>\n</div>\n",
            "general_notes": "<div style=\"font-family: 'Segoe UI', Roboto, sans-serif; line-height:1.8; color:#263238; background:#fafafa; padding:24px; border-radius:16px;\">\n  <h2 style=\"margin:0 0 12px; color:#0d47a1;\">📝 General Notes – Hours of Rest</h2>\n  <p style=\"margin:0 0 18px; color:#455a64;\">\n    Purpose: <strong>Ensure crew rest complies with ILO/IMO requirements to prevent fatigue and N/Cs.</strong>\n  </p>\n\n  <h3 style=\"margin:18px 0 10px; color:#00695c;\">Scope</h3>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>Applies to: <strong>All seafarers on board</strong></li>\n    <li>Vessel: <strong>MV Example</strong></li>\n    <li>Effective: <strong>2025-09-09</strong></li>\n  </ul>\n\n  <h3 style=\"margin:18px 0 10px; color:#4a148c;\">Key Points</h3>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>• Minimum <strong>10 hours rest in any 24h</strong> (one block ≥ 6h; max 14h gap)</li>\n    <li>• Minimum <strong>77 hours rest in 7 days</strong></li>\n    <li>• Maintain daily rest logs; highlight deviations and corrective actions</li>\n  </ul>\n\n  <h3 style=\"margin:18px 0 10px; color:#e65100;\">Do / Don’t</h3>\n  <ul style=\"padding-left:22px; margin:0 0 6px;\">\n    <li>✅ Plan watches to protect mandatory rest</li>\n    <li>✅ Use digital logs; verify totals before sign-off</li>\n  </ul>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>🚫 Don’t schedule drills that cause avoidable rest disturbance</li>\n    <li>🚫 Don’t leave monthly compliance reporting to the last minute</li>\n  </ul>\n\n  <h3 style=\"margin:18px 0 10px; color:#2e7d32;\">Evidence / Records</h3>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>• Signed daily Hours-of-Rest records (crew & master)</li>\n    <li>• Monthly compliance summary sent to vessel manager</li>\n  </ul>\n\n  <h3 style=\"margin:18px 0 10px; color:#37474f;\">Red Flags</h3>\n  <ul style=\"padding-left:22px; margin:0 0 14px;\">\n    <li>⚠️ Two+ consecutive violations by any seafarer</li>\n    <li>⚠️ Records not aligned to ILO format / missing endorsements</li>\n  </ul>\n\n  <div style=\"margin-top:22px; padding:14px 16px; background:#e3f2fd; border-left:4px solid #1976d2; border-radius:8px;\">\n    <strong>Note:</strong> If on-call rest is disturbed, allocate <em>compensatory rest</em> at the earliest safe opportunity.\n  </div>\n\n  <p style=\"font-size:13px; color:#607d8b; margin-top:18px;\">\n    Owner: <strong>HSE Lead</strong> • Last updated: <strong>2025-09-09</strong>\n  </p>\n</div>\n",
            "findings": "<div style=\"font-family:'Segoe UI', Roboto, sans-serif; line-height:1.8; color:#263238; background:#fff; padding:32px; border-radius:12px; width:100%; box-sizing:border-box; border:1px solid #e0e0e0;\">\n\n  <h2 style=\"margin:0 0 18px; color:#0d47a1; font-size:22px; border-bottom:2px solid #bbdefb; padding-bottom:8px;\">\n    ✅ Findings — Class Survey Status & Statutory Certificates\n  </h2>\n\n  <!-- Quick Summary -->\n  <div style=\"display:flex; flex-wrap:wrap; gap:12px; margin:0 0 18px;\">\n    <span style=\"background:#e3f2fd; color:#0d47a1; padding:6px 10px; border-radius:20px; font-size:13px;\">\n      Latest Class Status: <strong>{{CLASS_STATUS_DATE}}</strong>\n    </span>\n    <span style=\"background:#e8f5e9; color:#1b5e20; padding:6px 10px; border-radius:20px; font-size:13px;\">\n      All Certificates Valid: <strong>{{YES_NO}}</strong>\n    </span>\n    <span style=\"background:#fff3e0; color:#e65100; padding:6px 10px; border-radius:20px; font-size:13px;\">\n      CoC / Recs Open: <strong>{{COUNT}}</strong>\n    </span>\n    <span style=\"background:#ede7f6; color:#4a148c; padding:6px 10px; border-radius:20px; font-size:13px;\">\n      Overdue Surveys: <strong>{{0_OR_COUNT}}</strong>\n    </span>\n  </div>\n\n  <!-- Key Positive Notes -->\n  <h3 style=\"color:#2e7d32; margin:16px 0 8px;\">✔ Highlights</h3>\n  <ul style=\"margin:0 0 18px; padding-left:22px; font-size:15px;\">\n    <li>Class Survey Status document is present and <strong>current</strong> as of {{CLASS_STATUS_DATE}}.</li>\n    <li>Core statutory set (LL, SEC, SRC, SMC, ISSC, MLC, IOPP, IAPP) appears <strong>valid</strong> with clear issue/expiry.</li>\n    <li>PMS reminders configured at <strong>T–90 / T–60 / T–30</strong> for upcoming surveys.</li>\n  </ul>\n\n  <!-- Deviations / Observations -->\n  <h3 style=\"color:#b71c1c; margin:8px 0 8px;\">⚠ Ob\n",
            "chapter": {
                "chapter_no": "2"
            },
            "training": {
                "id": 20,
                "question_id": 244,
                "status": "COMPLETED",
                "guide_read": "COMPLETED",
                "general_notes_read": "COMPLETED",
                "operator_procedures_read": "COMPLETED",
                "ship_notes_read": "COMPLETED",
            },
            "ship_note": null,
            "operator_procedure": null,
            "ship_notes": null
        },
    ]
};

// --- Map JSON Data to UI Data Structure ---
const QUESTIONS_DATA = COMPREHENSIVE_QUESTIONS_DATA.data.map(q => ({
    id: q.question_no,
    text: q.question,
    status: q.training.status.charAt(0).toUpperCase() + q.training.status.slice(1).toLowerCase(),
    fullData: q, // Keep the full data object for the modal
}));

// --- Status-based Button Data ---
const BUTTON_GROUPS = {
    'Completed': [
        { label: 'Guide to Inspector', type: 'guide' },
        { label: 'General Notes', type: 'general' },
        { label: 'Operator Procedures', type: 'operator' },
        { label: 'Ship Notes', type: 'ship' },
    ],
    'Inprogress': [
        { label: 'Guide to Inspector', type: 'guide' },
        { label: 'General Notes', type: 'general-active' },
        { label: 'Operator Procedures', type: 'operator-active' },
        { label: 'Ship Notes', type: 'ship' },
    ],
    'Pending': [
        { label: 'Guide to Inspector', type: 'guide-pending' },
        { label: 'General Notes', type: 'general-pending' },
        { label: 'Operator Procedures', type: 'operator-pending' },
        { label: 'Ship Notes', type: 'ship-pending' },
    ],
};

// --- Helper Component: Status Badge ---
const StatusBadge = ({ status }) => {
    let backgroundColor;
    let color;

    switch (status) {
        case 'Completed':
            backgroundColor = '#D4EFDC';
            color = '#28A745';
            break;
        case 'Inprogress':
            backgroundColor = '#FFF3CD';
            color = '#FFC107';
            break;
        case 'Pending':
            backgroundColor = '#F8D7DA';
            color = '#DC3545';
            break;
        default:
            backgroundColor = '#EAEAEA';
            color = '#000';
    }

    return (
        <View style={[styles.statusBadge, { backgroundColor }]}>
            <Text style={[styles.statusText, { color }]}>{status}</Text>
        </View>
    );
};

// --- Enhanced Question Card Component ---
const QuestionCard = ({ question, onCardPress, onButtonPress }) => {
    const buttons = BUTTON_GROUPS[question.status] || BUTTON_GROUPS['Pending'];
    const iconColor = question.status === 'Completed' ? '#28A745' : '#FFC107';
    const iconName = question.status === 'Completed' ? 'checkmark-circle' : 'time-outline';

    // Map button types to content types
    const getContentTypeFromButton = (buttonType) => {
        if (buttonType.includes('guide')) return 'guide';
        if (buttonType.includes('general')) return 'general';
        if (buttonType.includes('operator')) return 'operator';
        if (buttonType.includes('ship')) return 'ship';
        return 'guide';
    };

    return (
        <TouchableOpacity style={styles.questionCard} onPress={() => onCardPress(question, 'guide')}>
            <View style={styles.questionHeader}>
                <Ionicons name={iconName} size={20} color={iconColor} />
                <Text style={styles.questionId}>Question {question.id}</Text>
                <StatusBadge status={question.status} />
            </View>

            <Text style={styles.questionText}>{question.text}</Text>

            <View style={styles.buttonContainer}>
                {buttons.map((btn, index) => {
                    const isPending = btn.type.includes('pending');
                    const isCompletedOrActive = btn.type.includes('guide') || !isPending;
                    const btnColor = isPending ? '#DC3545' : '#FFF';
                    const btnBg = isPending ? 'transparent' : (isCompletedOrActive ? '#28A745' : '#FFC107');
                    const contentType = getContentTypeFromButton(btn.type);

                    return (
                        <TouchableOpacity
                            key={index}
                            style={[
                                styles.button,
                                isPending ? styles[`button_${btn.type}`] : { backgroundColor: btnBg }
                            ]}
                            onPress={(e) => {
                                e.stopPropagation(); // Prevent card press
                                onButtonPress(question, contentType);
                            }}
                        >
                            <Ionicons
                                name="person-outline"
                                size={14}
                                color={btnColor}
                                style={{ marginRight: 4 }}
                            />
                            <Text style={[styles.buttonText, { color: btnColor }]}>
                                {btn.label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </TouchableOpacity>
    );
};

// --- Main Screen Component ---
const ChapterDetailScreen = ({ route, navigation }) => {
    // State for Modal Management
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [selectedQuestionData, setSelectedQuestionData] = useState(null);
    const [selectedContentType, setSelectedContentType] = useState('guide');

    // Use data from JSON file
    const mockChapter = {
        title: COMPREHENSIVE_QUESTIONS_DATA.chapter.name,
        progressText: `${COMPREHENSIVE_QUESTIONS_DATA.summary.completedCount} of ${COMPREHENSIVE_QUESTIONS_DATA.summary.totalQuestions} questions completed`,
        completed: COMPREHENSIVE_QUESTIONS_DATA.summary.completedCount,
        inProgress: COMPREHENSIVE_QUESTIONS_DATA.summary.inprogressCount,
        pending: COMPREHENSIVE_QUESTIONS_DATA.summary.pendingCount,
        total: COMPREHENSIVE_QUESTIONS_DATA.summary.totalQuestions,
        percentage: COMPREHENSIVE_QUESTIONS_DATA.summary.completedPercent,
    };

    const chapter = route.params?.chapter || mockChapter;
    const progressWidth = `${(chapter.completed / chapter.total) * 100}%`;

    // Handler for card press (opens guide by default)
    const handleCardPress = (question, contentType = 'guide') => {
        setSelectedQuestionData(question.fullData);
        setSelectedContentType(contentType);
        setIsModalVisible(true);
    };

    // Handler for button press (opens specific content type)
    const handleButtonPress = (question, contentType) => {
        setSelectedQuestionData(question.fullData);
        setSelectedContentType(contentType);
        setIsModalVisible(true);
    };

    return (
        <SafeAreaView style={[styles.safeArea]} edges={['left', 'right']}>
            <FlatList
                data={QUESTIONS_DATA}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <QuestionCard
                        question={item}
                        onCardPress={handleCardPress}
                        onButtonPress={handleButtonPress}
                    />
                )}
                ListHeaderComponent={() => (
                    <View style={styles.header}>
                        <View style={styles.headerTop}>
                            <View style={styles.headerTitleContainer}>
                                <View style={styles.headerTitleRow}>
                                    <Ionicons name="people-circle-outline" size={30} color="#007AFF" style={styles.headerIcon} />
                                    <Text style={styles.headerTitle}>{chapter.title}</Text>
                                </View>
                                <Text style={styles.headerSubtitle}>{chapter.progressText}</Text>
                            </View>

                            <View style={styles.statusSummary}>
                                <View style={[styles.statusBox, styles.completedBox]}>
                                    <Text style={[styles.summaryCount, styles.completedColor]}>{chapter.completed}</Text>
                                    <Text style={[styles.summaryLabel, styles.completedColor]}>Completed</Text>
                                </View>
                                <View style={[styles.statusBox, styles.inProgressBox]}>
                                    <Text style={[styles.summaryCount, styles.inProgressColor]}>{chapter.inProgress}</Text>
                                    <Text style={[styles.summaryLabel, styles.inProgressColor]}>In Progress</Text>
                                </View>
                                <View style={[styles.statusBox, styles.pendingBox]}>
                                    <Text style={[styles.summaryCount, styles.pendingColor]}>{chapter.pending}</Text>
                                    <Text style={[styles.summaryLabel, styles.pendingColor]}>Pending</Text>
                                </View>
                            </View>
                        </View>

                        <View style={styles.progressBarWrapper}>
                            <View style={styles.progressBarContainer}>
                                <View style={[styles.progressBarFill, { width: progressWidth }]} />
                            </View>
                            <Text style={styles.percentageText}>{chapter.percentage}%</Text>
                        </View>

                        <View style={styles.filterBar}>
                            <Text style={styles.filterText}>Select filter</Text>
                            <Ionicons name="filter-outline" size={20} color="#007AFF" />
                        </View>
                    </View>
                )}
                contentContainerStyle={styles.listContent}
            />

            {/* Enhanced Modal with content type support */}
            <QuestionGuideModal
                isVisible={isModalVisible}
                onClose={() => setIsModalVisible(false)}
                questionData={selectedQuestionData}
                contentType={selectedContentType}
            />
        </SafeAreaView>
    );
};

// --- STYLESHEET (keep your existing styles) ---
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F2F2F7',
        paddingTop: 16,
        paddingBottom: 16,
    },
    listContent: {
        paddingHorizontal: 16,
    },
    header: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 15,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    headerTitleContainer: {
        flexShrink: 1,
    },
    headerTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
    },
    headerIcon: {
        marginRight: 8,
        color: '#28A745',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#666',
        marginLeft: 5,
    },
    statusSummary: {
        flexDirection: 'row',
        marginLeft: 10,
    },
    statusBox: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 55,
        height: 55,
        marginLeft: 5,
        borderRadius: 8,
        paddingVertical: 5,
        paddingHorizontal: 3,
    },
    completedBox: { backgroundColor: '#D4EFDC' },
    inProgressBox: { backgroundColor: '#FFF3CD' },
    pendingBox: { backgroundColor: '#F8D7DA' },
    summaryCount: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    summaryLabel: {
        fontSize: 10,
        fontWeight: '500',
        marginTop: 2,
        textAlign: 'center',
    },
    completedColor: { color: '#28A745' },
    inProgressColor: { color: '#FFC107' },
    pendingColor: { color: '#DC3545' },
    progressBarWrapper: {
        position: 'relative',
        marginBottom: 10,
        marginTop: 15,
    },
    progressBarContainer: {
        height: 10,
        backgroundColor: '#EAEAEA',
        borderRadius: 5,
        overflow: 'hidden',
        position: 'relative',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: '#28A745',
    },
    percentageText: {
        position: 'absolute',
        right: 0,
        top: -20,
        fontSize: 12,
        fontWeight: '600',
        color: '#666',
    },
    filterBar: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingVertical: 8,
        marginTop: 5,
    },
    filterText: {
        color: '#007AFF',
        marginRight: 5,
        fontWeight: '500',
        fontSize: 14,
    },
    questionCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 15,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    questionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    questionId: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
        marginLeft: 8,
        marginRight: 10,
    },
    questionText: {
        fontSize: 14,
        color: '#333',
        marginBottom: 10,
    },
    statusBadge: {
        borderRadius: 15,
        paddingHorizontal: 8,
        paddingVertical: 2,
        marginLeft: 'auto',
    },
    statusText: {
        fontSize: 12,
        fontWeight: 'bold',
    },
    buttonContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 5,
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 6,
        marginRight: 8,
        marginBottom: 8,
    },
    buttonText: {
        fontSize: 12,
        fontWeight: '600',
    },
    button_guide_pending: { borderWidth: 1, borderColor: '#DC3545' },
    button_general_pending: { borderWidth: 1, borderColor: '#DC3545' },
    button_operator_pending: { borderWidth: 1, borderColor: '#DC3545' },
    button_ship_pending: { borderWidth: 1, borderColor: '#DC3545' },
});

export default ChapterDetailScreen;