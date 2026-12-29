# Investigation summary: transactions.csv

Risk scores are rule-based anomaly indicators. They are not proof of fraud and need human review.

## T000755: HIGH (95/100), status: New
ACC0188 -> ACC0007, 214,000.00 UNSPECIFIED, 2026-11-24 15:36
- Unusually large amount (+25): 214,000.00 UNSPECIFIED is 21.4x the median of 10,000.00.
- Unusual account behaviour (+15): 214,000.00 UNSPECIFIED is 7.0x the usual 30,760.00 sent by ACC0188.
- New account relationship (+5): First transfer from ACC0188 to ACC0007 after 13 earlier transfers.
- Circular transfers (+30): Money moved in a circle: ACC0188 -> ACC0007 -> ACC0018 -> ACC0005 -> ACC0188.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000100: HIGH (85/100), status: New
ACC0094 -> ACC0131, 200,000.00 UNSPECIFIED, 2026-11-05 10:03
- Unusually large amount (+25): 200,000.00 UNSPECIFIED is 20.0x the median of 10,000.00.
- High transaction frequency (+20): ACC0094 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0094, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0094 to ACC0131 after 3 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000101: HIGH (85/100), status: New
ACC0094 -> ACC0050, 209,000.00 UNSPECIFIED, 2026-11-05 10:06
- Unusually large amount (+25): 209,000.00 UNSPECIFIED is 20.9x the median of 10,000.00.
- High transaction frequency (+20): ACC0094 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0094, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0094 to ACC0050 after 4 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000102: HIGH (85/100), status: New
ACC0094 -> ACC0039, 309,000.00 UNSPECIFIED, 2026-11-05 10:15
- Unusually large amount (+25): 309,000.00 UNSPECIFIED is 30.9x the median of 10,000.00.
- High transaction frequency (+20): ACC0094 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 6 transfers from ACC0094, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0094 to ACC0039 after 5 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000103: HIGH (85/100), status: New
ACC0094 -> ACC0010, 389,000.00 UNSPECIFIED, 2026-11-05 10:16
- Unusually large amount (+25): 389,000.00 UNSPECIFIED is 38.9x the median of 10,000.00.
- High transaction frequency (+20): ACC0094 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 6 transfers from ACC0094, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0094 to ACC0010 after 6 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000105: HIGH (85/100), status: New
ACC0094 -> ACC0110, 246,000.00 UNSPECIFIED, 2026-11-05 10:21
- Unusually large amount (+25): 246,000.00 UNSPECIFIED is 24.6x the median of 10,000.00.
- High transaction frequency (+20): ACC0094 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 6 transfers from ACC0094, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0094 to ACC0110 after 7 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000106: HIGH (85/100), status: New
ACC0094 -> ACC0128, 362,000.00 UNSPECIFIED, 2026-11-05 10:22
- Unusually large amount (+25): 362,000.00 UNSPECIFIED is 36.2x the median of 10,000.00.
- High transaction frequency (+20): ACC0094 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 6 transfers from ACC0094, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0094 to ACC0128 after 8 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000107: HIGH (85/100), status: New
ACC0094 -> ACC0001, 209,000.00 UNSPECIFIED, 2026-11-05 10:24
- Unusually large amount (+25): 209,000.00 UNSPECIFIED is 20.9x the median of 10,000.00.
- High transaction frequency (+20): ACC0094 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 6 transfers from ACC0094, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0094 to ACC0001 after 9 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000108: HIGH (85/100), status: New
ACC0094 -> ACC0015, 158,000.00 UNSPECIFIED, 2026-11-05 10:24
- Unusually large amount (+25): 158,000.00 UNSPECIFIED is 15.8x the median of 10,000.00.
- High transaction frequency (+20): ACC0094 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 6 transfers from ACC0094, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0094 to ACC0015 after 10 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000257: HIGH (85/100), status: New
ACC0056 -> ACC0058, 391,000.00 UNSPECIFIED, 2026-11-10 10:17
- Unusually large amount (+25): 391,000.00 UNSPECIFIED is 39.1x the median of 10,000.00.
- High transaction frequency (+20): ACC0056 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 6 transfers from ACC0056, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0056 to ACC0058 after 3 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000258: HIGH (85/100), status: New
ACC0056 -> ACC0183, 244,000.00 UNSPECIFIED, 2026-11-10 10:20
- Unusually large amount (+25): 244,000.00 UNSPECIFIED is 24.4x the median of 10,000.00.
- High transaction frequency (+20): ACC0056 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 6 transfers from ACC0056, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0056 to ACC0183 after 4 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000259: HIGH (85/100), status: New
ACC0056 -> ACC0142, 211,000.00 UNSPECIFIED, 2026-11-10 10:25
- Unusually large amount (+25): 211,000.00 UNSPECIFIED is 21.1x the median of 10,000.00.
- High transaction frequency (+20): ACC0056 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 6 transfers from ACC0056, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0056 to ACC0142 after 5 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000260: HIGH (85/100), status: New
ACC0056 -> ACC0159, 177,000.00 UNSPECIFIED, 2026-11-10 10:25
- Unusually large amount (+25): 177,000.00 UNSPECIFIED is 17.7x the median of 10,000.00.
- High transaction frequency (+20): ACC0056 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 6 transfers from ACC0056, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0056 to ACC0159 after 6 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000263: HIGH (85/100), status: New
ACC0056 -> ACC0167, 380,000.00 UNSPECIFIED, 2026-11-10 10:43
- Unusually large amount (+25): 380,000.00 UNSPECIFIED is 38.0x the median of 10,000.00.
- High transaction frequency (+20): ACC0056 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 8 transfers from ACC0056, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0056 to ACC0167 after 8 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000264: HIGH (85/100), status: New
ACC0056 -> ACC0212, 274,000.00 UNSPECIFIED, 2026-11-10 10:47
- Unusually large amount (+25): 274,000.00 UNSPECIFIED is 27.4x the median of 10,000.00.
- High transaction frequency (+20): ACC0056 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 8 transfers from ACC0056, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0056 to ACC0212 after 9 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000265: HIGH (85/100), status: New
ACC0056 -> ACC0131, 329,000.00 UNSPECIFIED, 2026-11-10 10:49
- Unusually large amount (+25): 329,000.00 UNSPECIFIED is 32.9x the median of 10,000.00.
- High transaction frequency (+20): ACC0056 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 8 transfers from ACC0056, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0056 to ACC0131 after 10 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000266: HIGH (85/100), status: New
ACC0056 -> ACC0002, 343,000.00 UNSPECIFIED, 2026-11-10 10:52
- Unusually large amount (+25): 343,000.00 UNSPECIFIED is 34.3x the median of 10,000.00.
- High transaction frequency (+20): ACC0056 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 8 transfers from ACC0056, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0056 to ACC0002 after 11 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000267: HIGH (85/100), status: New
ACC0056 -> ACC0101, 329,000.00 UNSPECIFIED, 2026-11-10 10:52
- Unusually large amount (+25): 329,000.00 UNSPECIFIED is 32.9x the median of 10,000.00.
- High transaction frequency (+20): ACC0056 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 8 transfers from ACC0056, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0056 to ACC0101 after 12 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000268: HIGH (85/100), status: New
ACC0056 -> ACC0067, 293,000.00 UNSPECIFIED, 2026-11-10 10:54
- Unusually large amount (+25): 293,000.00 UNSPECIFIED is 29.3x the median of 10,000.00.
- High transaction frequency (+20): ACC0056 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 8 transfers from ACC0056, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0056 to ACC0067 after 13 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000269: HIGH (85/100), status: New
ACC0056 -> ACC0011, 314,000.00 UNSPECIFIED, 2026-11-10 10:55
- Unusually large amount (+25): 314,000.00 UNSPECIFIED is 31.4x the median of 10,000.00.
- High transaction frequency (+20): ACC0056 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 8 transfers from ACC0056, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0056 to ACC0011 after 14 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000270: HIGH (85/100), status: New
ACC0056 -> ACC0017, 383,000.00 UNSPECIFIED, 2026-11-10 10:55
- Unusually large amount (+25): 383,000.00 UNSPECIFIED is 38.3x the median of 10,000.00.
- High transaction frequency (+20): ACC0056 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 8 transfers from ACC0056, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0056 to ACC0017 after 15 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000690: HIGH (85/100), status: New
ACC0188 -> ACC0032, 118,100.00 UNSPECIFIED, 2026-11-23 03:04
- Unusually large amount (+25): 118,100.00 UNSPECIFIED is 11.8x the median of 10,000.00.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0188, each at most 5 min apart.
- Unusual account behaviour (+15): 118,100.00 UNSPECIFIED is 4.2x the usual 27,960.00 sent by ACC0188.
- New account relationship (+5): First transfer from ACC0188 to ACC0032 after 9 earlier transfers.
- Night activity (+5): Transfer during night hours (3:00 local).
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000691: HIGH (85/100), status: New
ACC0188 -> ACC0058, 153,600.00 UNSPECIFIED, 2026-11-23 03:08
- Unusually large amount (+25): 153,600.00 UNSPECIFIED is 15.4x the median of 10,000.00.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0188, each at most 5 min apart.
- Unusual account behaviour (+15): 153,600.00 UNSPECIFIED is 5.5x the usual 27,980.00 sent by ACC0188.
- New account relationship (+5): First transfer from ACC0188 to ACC0058 after 10 earlier transfers.
- Night activity (+5): Transfer during night hours (3:00 local).
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000762: HIGH (85/100), status: New
ACC0018 -> ACC0005, 209,800.00 UNSPECIFIED, 2026-11-24 17:40
- Unusually large amount (+25): 209,800.00 UNSPECIFIED is 21.0x the median of 10,000.00.
- Unusual account behaviour (+15): 209,800.00 UNSPECIFIED is 28.0x the usual 7,480.00 sent by ACC0018.
- New account relationship (+5): First transfer from ACC0018 to ACC0005 after 5 earlier transfers.
- Circular transfers (+30): Money moved in a circle: ACC0188 -> ACC0007 -> ACC0018 -> ACC0005 -> ACC0188.
- Unusual channel change (+10): New transaction channel: web.

## T000782: HIGH (85/100), status: New
ACC0033 -> ACC0047, 402,000.00 UNSPECIFIED, 2026-11-25 10:09
- Unusually large amount (+25): 402,000.00 UNSPECIFIED is 40.2x the median of 10,000.00.
- High transaction frequency (+20): ACC0033 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 7 transfers from ACC0033, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0033 to ACC0047 after 3 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000783: HIGH (85/100), status: New
ACC0033 -> ACC0182, 332,000.00 UNSPECIFIED, 2026-11-25 10:10
- Unusually large amount (+25): 332,000.00 UNSPECIFIED is 33.2x the median of 10,000.00.
- High transaction frequency (+20): ACC0033 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 7 transfers from ACC0033, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0033 to ACC0182 after 4 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000784: HIGH (85/100), status: New
ACC0033 -> ACC0215, 412,000.00 UNSPECIFIED, 2026-11-25 10:14
- Unusually large amount (+25): 412,000.00 UNSPECIFIED is 41.2x the median of 10,000.00.
- High transaction frequency (+20): ACC0033 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 7 transfers from ACC0033, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0033 to ACC0215 after 5 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000785: HIGH (85/100), status: New
ACC0033 -> ACC0227, 403,000.00 UNSPECIFIED, 2026-11-25 10:16
- Unusually large amount (+25): 403,000.00 UNSPECIFIED is 40.3x the median of 10,000.00.
- High transaction frequency (+20): ACC0033 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 7 transfers from ACC0033, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0033 to ACC0227 after 6 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000786: HIGH (85/100), status: New
ACC0033 -> ACC0013, 159,000.00 UNSPECIFIED, 2026-11-25 10:23
- Unusually large amount (+25): 159,000.00 UNSPECIFIED is 15.9x the median of 10,000.00.
- High transaction frequency (+20): ACC0033 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 3 transfers from ACC0033, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0033 to ACC0013 after 7 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000787: HIGH (85/100), status: New
ACC0033 -> ACC0124, 272,000.00 UNSPECIFIED, 2026-11-25 10:27
- Unusually large amount (+25): 272,000.00 UNSPECIFIED is 27.2x the median of 10,000.00.
- High transaction frequency (+20): ACC0033 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 3 transfers from ACC0033, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0033 to ACC0124 after 8 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000788: HIGH (85/100), status: New
ACC0033 -> ACC0183, 196,000.00 UNSPECIFIED, 2026-11-25 10:30
- Unusually large amount (+25): 196,000.00 UNSPECIFIED is 19.6x the median of 10,000.00.
- High transaction frequency (+20): ACC0033 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 3 transfers from ACC0033, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0033 to ACC0183 after 9 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000790: HIGH (85/100), status: New
ACC0033 -> ACC0226, 322,000.00 UNSPECIFIED, 2026-11-25 10:49
- Unusually large amount (+25): 322,000.00 UNSPECIFIED is 32.2x the median of 10,000.00.
- High transaction frequency (+20): ACC0033 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0033, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0033 to ACC0226 after 11 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000791: HIGH (85/100), status: New
ACC0033 -> ACC0133, 272,000.00 UNSPECIFIED, 2026-11-25 10:51
- Unusually large amount (+25): 272,000.00 UNSPECIFIED is 27.2x the median of 10,000.00.
- High transaction frequency (+20): ACC0033 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0033, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0033 to ACC0133 after 12 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000792: HIGH (85/100), status: New
ACC0033 -> ACC0135, 365,000.00 UNSPECIFIED, 2026-11-25 10:52
- Unusually large amount (+25): 365,000.00 UNSPECIFIED is 36.5x the median of 10,000.00.
- High transaction frequency (+20): ACC0033 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0033, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0033 to ACC0135 after 13 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000793: HIGH (85/100), status: New
ACC0033 -> ACC0068, 156,000.00 UNSPECIFIED, 2026-11-25 10:56
- Unusually large amount (+25): 156,000.00 UNSPECIFIED is 15.6x the median of 10,000.00.
- High transaction frequency (+20): ACC0033 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0033, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0033 to ACC0068 after 14 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000794: HIGH (85/100), status: New
ACC0033 -> ACC0188, 391,000.00 UNSPECIFIED, 2026-11-25 10:58
- Unusually large amount (+25): 391,000.00 UNSPECIFIED is 39.1x the median of 10,000.00.
- High transaction frequency (+20): ACC0033 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0033, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0033 to ACC0188 after 15 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000097: HIGH (80/100), status: New
ACC0094 -> ACC0068, 211,000.00 UNSPECIFIED, 2026-11-05 10:01
- Unusually large amount (+25): 211,000.00 UNSPECIFIED is 21.1x the median of 10,000.00.
- High transaction frequency (+20): ACC0094 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0094, each at most 5 min apart.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000098: HIGH (80/100), status: New
ACC0094 -> ACC0209, 263,000.00 UNSPECIFIED, 2026-11-05 10:01
- Unusually large amount (+25): 263,000.00 UNSPECIFIED is 26.3x the median of 10,000.00.
- High transaction frequency (+20): ACC0094 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0094, each at most 5 min apart.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000099: HIGH (80/100), status: New
ACC0094 -> ACC0142, 333,000.00 UNSPECIFIED, 2026-11-05 10:03
- Unusually large amount (+25): 333,000.00 UNSPECIFIED is 33.3x the median of 10,000.00.
- High transaction frequency (+20): ACC0094 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0094, each at most 5 min apart.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000255: HIGH (80/100), status: New
ACC0056 -> ACC0071, 205,000.00 UNSPECIFIED, 2026-11-10 10:15
- Unusually large amount (+25): 205,000.00 UNSPECIFIED is 20.5x the median of 10,000.00.
- High transaction frequency (+20): ACC0056 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 6 transfers from ACC0056, each at most 5 min apart.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000256: HIGH (80/100), status: New
ACC0056 -> ACC0170, 366,000.00 UNSPECIFIED, 2026-11-10 10:16
- Unusually large amount (+25): 366,000.00 UNSPECIFIED is 36.6x the median of 10,000.00.
- High transaction frequency (+20): ACC0056 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 6 transfers from ACC0056, each at most 5 min apart.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000380: HIGH (80/100), status: New
ACC0144 -> ACC0066, 247,500.00 UNSPECIFIED, 2026-11-13 19:13
- Unusually large amount (+25): 247,500.00 UNSPECIFIED is 24.8x the median of 10,000.00.
- New account relationship (+5): First transfer from ACC0144 to ACC0066 after 3 earlier transfers.
- Circular transfers (+30): Money moved in a circle: ACC0071 -> ACC0144 -> ACC0066 -> ACC0071.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000779: HIGH (80/100), status: New
ACC0033 -> ACC0048, 224,000.00 UNSPECIFIED, 2026-11-25 10:00
- Unusually large amount (+25): 224,000.00 UNSPECIFIED is 22.4x the median of 10,000.00.
- High transaction frequency (+20): ACC0033 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 7 transfers from ACC0033, each at most 5 min apart.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000780: HIGH (80/100), status: New
ACC0033 -> ACC0166, 141,000.00 UNSPECIFIED, 2026-11-25 10:04
- Unusually large amount (+25): 141,000.00 UNSPECIFIED is 14.1x the median of 10,000.00.
- High transaction frequency (+20): ACC0033 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 7 transfers from ACC0033, each at most 5 min apart.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.
Note: очень рисково

## T000781: HIGH (80/100), status: New
ACC0033 -> ACC0184, 197,000.00 UNSPECIFIED, 2026-11-25 10:08
- Unusually large amount (+25): 197,000.00 UNSPECIFIED is 19.7x the median of 10,000.00.
- High transaction frequency (+20): ACC0033 sent at least 6 transfers within 60 minutes.
- Rapid successive transfers (+20): Part of a chain of 7 transfers from ACC0033, each at most 5 min apart.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000381: HIGH (75/100), status: New
ACC0066 -> ACC0071, 245,000.00 UNSPECIFIED, 2026-11-13 20:09
- Unusually large amount (+25): 245,000.00 UNSPECIFIED is 24.5x the median of 10,000.00.
- Circular transfers (+30): Money moved in a circle: ACC0071 -> ACC0144 -> ACC0066 -> ACC0071.
- Pass-through account (+20): Outgoing transfer in possible pass-through activity.

## T000433: HIGH (75/100), status: New
ACC0214 -> ACC0127, 752,000.00 UNSPECIFIED, 2026-11-15 14:12
- Unusually large amount (+25): 752,000.00 UNSPECIFIED is 75.2x the median of 10,000.00.
- Unusual account behaviour (+15): 752,000.00 UNSPECIFIED is 115.3x the usual 6,520.00 sent by ACC0214.
- New account relationship (+5): First transfer from ACC0214 to ACC0127 after 6 earlier transfers.
- Unusual geographic activity (+10): New location: Астана.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000758: HIGH (75/100), status: New
ACC0007 -> ACC0018, 211,900.00 UNSPECIFIED, 2026-11-24 16:30
- Unusually large amount (+25): 211,900.00 UNSPECIFIED is 21.2x the median of 10,000.00.
- Circular transfers (+30): Money moved in a circle: ACC0188 -> ACC0007 -> ACC0018 -> ACC0005 -> ACC0188.
- Pass-through account (+20): Outgoing transfer in possible pass-through activity.

## T000768: HIGH (75/100), status: New
ACC0005 -> ACC0188, 207,700.00 UNSPECIFIED, 2026-11-24 19:37
- Unusually large amount (+25): 207,700.00 UNSPECIFIED is 20.8x the median of 10,000.00.
- Unusual account behaviour (+15): 207,700.00 UNSPECIFIED is 45.2x the usual 4,600.00 sent by ACC0005.
- New account relationship (+5): First transfer from ACC0005 to ACC0188 after 7 earlier transfers.
- Circular transfers (+30): Money moved in a circle: ACC0188 -> ACC0007 -> ACC0018 -> ACC0005 -> ACC0188.

## T000214: HIGH (70/100), status: New
ACC0078 -> ACC0122, 94,200.00 UNSPECIFIED, 2026-11-09 03:40
- Unusually large amount (+25): 94,200.00 UNSPECIFIED is 9.4x the median of 10,000.00.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0078, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0078 to ACC0122 after 3 earlier transfers.
- Night activity (+5): Transfer during night hours (3:00 local).
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000215: HIGH (70/100), status: New
ACC0078 -> ACC0205, 54,700.00 UNSPECIFIED, 2026-11-09 03:44
- Unusually large amount (+25): 54,700.00 UNSPECIFIED is 5.5x the median of 10,000.00.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0078, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0078 to ACC0205 after 4 earlier transfers.
- Night activity (+5): Transfer during night hours (3:00 local).
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000216: HIGH (70/100), status: New
ACC0078 -> ACC0188, 96,300.00 UNSPECIFIED, 2026-11-09 03:46
- Unusually large amount (+25): 96,300.00 UNSPECIFIED is 9.6x the median of 10,000.00.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0078, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0078 to ACC0188 after 5 earlier transfers.
- Night activity (+5): Transfer during night hours (3:00 local).
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000689: HIGH (70/100), status: New
ACC0188 -> ACC0100, 72,200.00 UNSPECIFIED, 2026-11-23 02:59
- Unusually large amount (+25): 72,200.00 UNSPECIFIED is 7.2x the median of 10,000.00.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0188, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0188 to ACC0100 after 8 earlier transfers.
- Night activity (+5): Transfer during night hours (2:00 local).
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000692: HIGH (70/100), status: New
ACC0188 -> ACC0096, 81,700.00 UNSPECIFIED, 2026-11-23 03:11
- Unusually large amount (+25): 81,700.00 UNSPECIFIED is 8.2x the median of 10,000.00.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0188, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0188 to ACC0096 after 11 earlier transfers.
- Night activity (+5): Transfer during night hours (3:00 local).
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000693: HIGH (70/100), status: New
ACC0188 -> ACC0050, 76,700.00 UNSPECIFIED, 2026-11-23 03:14
- Unusually large amount (+25): 76,700.00 UNSPECIFIED is 7.7x the median of 10,000.00.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0188, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0188 to ACC0050 after 12 earlier transfers.
- Night activity (+5): Transfer during night hours (3:00 local).
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000109: HIGH (65/100), status: New
ACC0094 -> ACC0166, 294,000.00 UNSPECIFIED, 2026-11-05 10:32
- Unusually large amount (+25): 294,000.00 UNSPECIFIED is 29.4x the median of 10,000.00.
- High transaction frequency (+20): ACC0094 sent at least 6 transfers within 60 minutes.
- New account relationship (+5): First transfer from ACC0094 to ACC0166 after 11 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000110: HIGH (65/100), status: New
ACC0094 -> ACC0026, 275,000.00 UNSPECIFIED, 2026-11-05 10:34
- Unusually large amount (+25): 275,000.00 UNSPECIFIED is 27.5x the median of 10,000.00.
- High transaction frequency (+20): ACC0094 sent at least 6 transfers within 60 minutes.
- New account relationship (+5): First transfer from ACC0094 to ACC0026 after 12 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000111: HIGH (65/100), status: New
ACC0094 -> ACC0139, 347,000.00 UNSPECIFIED, 2026-11-05 10:41
- Unusually large amount (+25): 347,000.00 UNSPECIFIED is 34.7x the median of 10,000.00.
- High transaction frequency (+20): ACC0094 sent at least 6 transfers within 60 minutes.
- New account relationship (+5): First transfer from ACC0094 to ACC0139 after 13 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000112: HIGH (65/100), status: New
ACC0094 -> ACC0007, 403,000.00 UNSPECIFIED, 2026-11-05 10:46
- Unusually large amount (+25): 403,000.00 UNSPECIFIED is 40.3x the median of 10,000.00.
- High transaction frequency (+20): ACC0094 sent at least 6 transfers within 60 minutes.
- New account relationship (+5): First transfer from ACC0094 to ACC0007 after 14 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000113: HIGH (65/100), status: New
ACC0094 -> ACC0014, 157,000.00 UNSPECIFIED, 2026-11-05 10:56
- Unusually large amount (+25): 157,000.00 UNSPECIFIED is 15.7x the median of 10,000.00.
- High transaction frequency (+20): ACC0094 sent at least 6 transfers within 60 minutes.
- New account relationship (+5): First transfer from ACC0094 to ACC0014 after 15 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000212: HIGH (65/100), status: New
ACC0078 -> ACC0165, 55,700.00 UNSPECIFIED, 2026-11-09 03:34
- Unusually large amount (+25): 55,700.00 UNSPECIFIED is 5.6x the median of 10,000.00.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0078, each at most 5 min apart.
- Night activity (+5): Transfer during night hours (3:00 local).
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000213: HIGH (65/100), status: New
ACC0078 -> ACC0130, 94,700.00 UNSPECIFIED, 2026-11-09 03:35
- Unusually large amount (+25): 94,700.00 UNSPECIFIED is 9.5x the median of 10,000.00.
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0078, each at most 5 min apart.
- Night activity (+5): Transfer during night hours (3:00 local).
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000261: HIGH (65/100), status: New
ACC0056 -> ACC0040, 169,000.00 UNSPECIFIED, 2026-11-10 10:32
- Unusually large amount (+25): 169,000.00 UNSPECIFIED is 16.9x the median of 10,000.00.
- High transaction frequency (+20): ACC0056 sent at least 6 transfers within 60 minutes.
- New account relationship (+5): First transfer from ACC0056 to ACC0040 after 7 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000619: HIGH (65/100), status: New
ACC0076 -> ACC0193, 463,000.00 UNSPECIFIED, 2026-11-21 11:17
- Unusually large amount (+25): 463,000.00 UNSPECIFIED is 46.3x the median of 10,000.00.
- Unusual account behaviour (+15): 463,000.00 UNSPECIFIED is 22.3x the usual 20,750.00 sent by ACC0076.
- New account relationship (+5): First transfer from ACC0076 to ACC0193 after 8 earlier transfers.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000789: HIGH (65/100), status: New
ACC0033 -> ACC0214, 216,000.00 UNSPECIFIED, 2026-11-25 10:42
- Unusually large amount (+25): 216,000.00 UNSPECIFIED is 21.6x the median of 10,000.00.
- High transaction frequency (+20): ACC0033 sent at least 6 transfers within 60 minutes.
- New account relationship (+5): First transfer from ACC0033 to ACC0214 after 10 earlier transfers.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000253: HIGH (60/100), status: New
ACC0056 -> ACC0034, 205,000.00 UNSPECIFIED, 2026-11-10 10:05
- Unusually large amount (+25): 205,000.00 UNSPECIFIED is 20.5x the median of 10,000.00.
- High transaction frequency (+20): ACC0056 sent at least 6 transfers within 60 minutes.
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000277: MEDIUM (55/100), status: New
ACC0204 -> ACC0109, 4,200,000.00 UNSPECIFIED, 2026-11-10 14:56
- Unusually large amount (+25): 4,200,000.00 UNSPECIFIED is 420.0x the median of 10,000.00.
- Unusual account behaviour (+15): 4,200,000.00 UNSPECIFIED is 840.0x the usual 5,000.00 sent by ACC0204.
- New account relationship (+5): First transfer from ACC0204 to ACC0109 after 4 earlier transfers.
- Unusual channel change (+10): New transaction channel: web.

## T000367: MEDIUM (55/100), status: New
ACC0071 -> ACC0144, 250,000.00 UNSPECIFIED, 2026-11-13 15:25
- Unusually large amount (+25): 250,000.00 UNSPECIFIED is 25.0x the median of 10,000.00.
- Circular transfers (+30): Money moved in a circle: ACC0071 -> ACC0144 -> ACC0066 -> ACC0071.

## T000233: MEDIUM (45/100), status: New
ACC0181 -> ACC0028, 74,500.00 UNSPECIFIED, 2026-11-09 15:31
- Unusually large amount (+25): 74,500.00 UNSPECIFIED is 7.5x the median of 10,000.00.
- Unusual account behaviour (+15): 74,500.00 UNSPECIFIED is 6.9x the usual 10,850.00 sent by ACC0181.
- New account relationship (+5): First transfer from ACC0181 to ACC0028 after 5 earlier transfers.

## T000365: MEDIUM (45/100), status: New
ACC0047 -> ACC0208, 284,000.00 UNSPECIFIED, 2026-11-13 14:12
- Unusually large amount (+25): 284,000.00 UNSPECIFIED is 28.4x the median of 10,000.00.
- Unusual account behaviour (+15): 284,000.00 UNSPECIFIED is 32.9x the usual 8,640.00 sent by ACC0047.
- New account relationship (+5): First transfer from ACC0047 to ACC0208 after 4 earlier transfers.

## T000396: MEDIUM (45/100), status: New
ACC0080 -> ACC0090, 99,700.00 UNSPECIFIED, 2026-11-14 12:28
- Unusually large amount (+25): 99,700.00 UNSPECIFIED is 10.0x the median of 10,000.00.
- Unusual account behaviour (+15): 99,700.00 UNSPECIFIED is 6.6x the usual 15,045.00 sent by ACC0080.
- New account relationship (+5): First transfer from ACC0080 to ACC0090 after 6 earlier transfers.

## T000435: MEDIUM (45/100), status: New
ACC0127 -> ACC0108, 709,600.00 UNSPECIFIED, 2026-11-15 14:37
- Unusually large amount (+25): 709,600.00 UNSPECIFIED is 71.0x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000437: MEDIUM (45/100), status: New
ACC0108 -> ACC0216, 691,800.00 UNSPECIFIED, 2026-11-15 15:14
- Unusually large amount (+25): 691,800.00 UNSPECIFIED is 69.2x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000438: MEDIUM (45/100), status: New
ACC0216 -> ACC0060, 679,500.00 UNSPECIFIED, 2026-11-15 15:30
- Unusually large amount (+25): 679,500.00 UNSPECIFIED is 68.0x the median of 10,000.00.
- Pass-through account (+20): Outgoing transfer in possible pass-through activity.

## T000454: MEDIUM (45/100), status: New
ACC0076 -> ACC0057, 24,400.00 UNSPECIFIED, 2026-11-16 03:03
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0076, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0076 to ACC0057 after 3 earlier transfers.
- Night activity (+5): Transfer during night hours (3:00 local).
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000455: MEDIUM (45/100), status: New
ACC0076 -> ACC0066, 20,800.00 UNSPECIFIED, 2026-11-16 03:06
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0076, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0076 to ACC0066 after 4 earlier transfers.
- Night activity (+5): Transfer during night hours (3:00 local).
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000456: MEDIUM (45/100), status: New
ACC0076 -> ACC0190, 20,700.00 UNSPECIFIED, 2026-11-16 03:09
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0076, each at most 5 min apart.
- New account relationship (+5): First transfer from ACC0076 to ACC0190 after 5 earlier transfers.
- Night activity (+5): Transfer during night hours (3:00 local).
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000507: MEDIUM (45/100), status: New
ACC0027 -> ACC0069, 414,000.00 UNSPECIFIED, 2026-11-17 13:50
- Unusually large amount (+25): 414,000.00 UNSPECIFIED is 41.4x the median of 10,000.00.
- Unusual account behaviour (+15): 414,000.00 UNSPECIFIED is 24.9x the usual 16,620.00 sent by ACC0027.
- New account relationship (+5): First transfer from ACC0027 to ACC0069 after 5 earlier transfers.

## T000552: MEDIUM (45/100), status: New
ACC0054 -> ACC0141, 683,000.00 UNSPECIFIED, 2026-11-18 19:14
- Unusually large amount (+25): 683,000.00 UNSPECIFIED is 68.3x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000554: MEDIUM (45/100), status: New
ACC0141 -> ACC0023, 646,000.00 UNSPECIFIED, 2026-11-18 19:30
- Unusually large amount (+25): 646,000.00 UNSPECIFIED is 64.6x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000555: MEDIUM (45/100), status: New
ACC0023 -> ACC0150, 628,600.00 UNSPECIFIED, 2026-11-18 19:47
- Unusually large amount (+25): 628,600.00 UNSPECIFIED is 62.9x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000556: MEDIUM (45/100), status: New
ACC0150 -> ACC0197, 603,400.00 UNSPECIFIED, 2026-11-18 20:09
- Unusually large amount (+25): 603,400.00 UNSPECIFIED is 60.3x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000558: MEDIUM (45/100), status: New
ACC0197 -> ACC0177, 570,300.00 UNSPECIFIED, 2026-11-18 20:37
- Unusually large amount (+25): 570,300.00 UNSPECIFIED is 57.0x the median of 10,000.00.
- Pass-through account (+20): Outgoing transfer in possible pass-through activity.

## T000569: MEDIUM (45/100), status: New
ACC0208 -> ACC0170, 279,000.00 UNSPECIFIED, 2026-11-19 09:22
- Unusually large amount (+25): 279,000.00 UNSPECIFIED is 27.9x the median of 10,000.00.
- Unusual account behaviour (+15): 279,000.00 UNSPECIFIED is 16.4x the usual 17,000.00 sent by ACC0208.
- New account relationship (+5): First transfer from ACC0208 to ACC0170 after 5 earlier transfers.

## T000622: MEDIUM (45/100), status: New
ACC0193 -> ACC0073, 444,900.00 UNSPECIFIED, 2026-11-21 11:34
- Unusually large amount (+25): 444,900.00 UNSPECIFIED is 44.5x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000623: MEDIUM (45/100), status: New
ACC0073 -> ACC0229, 427,600.00 UNSPECIFIED, 2026-11-21 11:59
- Unusually large amount (+25): 427,600.00 UNSPECIFIED is 42.8x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000626: MEDIUM (45/100), status: New
ACC0229 -> ACC0164, 413,400.00 UNSPECIFIED, 2026-11-21 12:32
- Unusually large amount (+25): 413,400.00 UNSPECIFIED is 41.3x the median of 10,000.00.
- Pass-through account (+20): Outgoing transfer in possible pass-through activity.

## T000743: MEDIUM (45/100), status: New
ACC0158 -> ACC0148, 476,000.00 UNSPECIFIED, 2026-11-24 11:52
- Unusually large amount (+25): 476,000.00 UNSPECIFIED is 47.6x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000744: MEDIUM (45/100), status: New
ACC0148 -> ACC0162, 464,900.00 UNSPECIFIED, 2026-11-24 12:14
- Unusually large amount (+25): 464,900.00 UNSPECIFIED is 46.5x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000748: MEDIUM (45/100), status: New
ACC0162 -> ACC0218, 444,100.00 UNSPECIFIED, 2026-11-24 12:41
- Unusually large amount (+25): 444,100.00 UNSPECIFIED is 44.4x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000749: MEDIUM (45/100), status: New
ACC0218 -> ACC0012, 426,000.00 UNSPECIFIED, 2026-11-24 12:54
- Unusually large amount (+25): 426,000.00 UNSPECIFIED is 42.6x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000750: MEDIUM (45/100), status: New
ACC0012 -> ACC0093, 405,600.00 UNSPECIFIED, 2026-11-24 13:13
- Unusually large amount (+25): 405,600.00 UNSPECIFIED is 40.6x the median of 10,000.00.
- Pass-through account (+20): Outgoing transfer in possible pass-through activity.

## T000803: MEDIUM (45/100), status: New
ACC0217 -> ACC0223, 900,000.00 UNSPECIFIED, 2026-11-25 13:14
- Unusually large amount (+25): 900,000.00 UNSPECIFIED is 90.0x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000804: MEDIUM (45/100), status: New
ACC0223 -> ACC0043, 268,000.00 UNSPECIFIED, 2026-11-25 13:25
- Unusually large amount (+25): 268,000.00 UNSPECIFIED is 26.8x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000805: MEDIUM (45/100), status: New
ACC0223 -> ACC0064, 295,000.00 UNSPECIFIED, 2026-11-25 13:31
- Unusually large amount (+25): 295,000.00 UNSPECIFIED is 29.5x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000806: MEDIUM (45/100), status: New
ACC0223 -> ACC0104, 310,000.00 UNSPECIFIED, 2026-11-25 13:38
- Unusually large amount (+25): 310,000.00 UNSPECIFIED is 31.0x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000808: MEDIUM (45/100), status: New
ACC0104 -> ACC0137, 300,700.00 UNSPECIFIED, 2026-11-25 13:55
- Unusually large amount (+25): 300,700.00 UNSPECIFIED is 30.1x the median of 10,000.00.
- Pass-through account (+20): Outgoing transfer in possible pass-through activity.

## T000809: MEDIUM (45/100), status: New
ACC0043 -> ACC0137, 260,000.00 UNSPECIFIED, 2026-11-25 13:57
- Unusually large amount (+25): 260,000.00 UNSPECIFIED is 26.0x the median of 10,000.00.
- Pass-through account (+20): Outgoing transfer in possible pass-through activity.

## T000810: MEDIUM (45/100), status: New
ACC0064 -> ACC0137, 286,200.00 UNSPECIFIED, 2026-11-25 14:01
- Unusually large amount (+25): 286,200.00 UNSPECIFIED is 28.6x the median of 10,000.00.
- Pass-through account (+20): Outgoing transfer in possible pass-through activity.

## T000868: MEDIUM (45/100), status: New
ACC0106 -> ACC0145, 640,000.00 UNSPECIFIED, 2026-11-27 14:12
- Unusually large amount (+25): 640,000.00 UNSPECIFIED is 64.0x the median of 10,000.00.
- Unusual account behaviour (+15): 640,000.00 UNSPECIFIED is 25.4x the usual 25,160.00 sent by ACC0106.
- New account relationship (+5): First transfer from ACC0106 to ACC0145 after 11 earlier transfers.

## T000921: MEDIUM (45/100), status: New
ACC0207 -> ACC0200, 763,000.00 UNSPECIFIED, 2026-11-28 19:38
- Unusually large amount (+25): 763,000.00 UNSPECIFIED is 76.3x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000922: MEDIUM (45/100), status: New
ACC0200 -> ACC0052, 734,100.00 UNSPECIFIED, 2026-11-28 20:02
- Unusually large amount (+25): 734,100.00 UNSPECIFIED is 73.4x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000923: MEDIUM (45/100), status: New
ACC0052 -> ACC0192, 702,600.00 UNSPECIFIED, 2026-11-28 20:26
- Unusually large amount (+25): 702,600.00 UNSPECIFIED is 70.3x the median of 10,000.00.
- Pass-through account (+20): Incoming funds followed by substantial outgoing transfers.

## T000924: MEDIUM (45/100), status: New
ACC0192 -> ACC0055, 673,100.00 UNSPECIFIED, 2026-11-28 20:55
- Unusually large amount (+25): 673,100.00 UNSPECIFIED is 67.3x the median of 10,000.00.
- Pass-through account (+20): Outgoing transfer in possible pass-through activity.

## T000397: MEDIUM (40/100), status: New
ACC0080 -> ACC0090, 99,800.00 UNSPECIFIED, 2026-11-14 12:54
- Unusually large amount (+25): 99,800.00 UNSPECIFIED is 10.0x the median of 10,000.00.
- Unusual account behaviour (+15): 99,800.00 UNSPECIFIED is 6.0x the usual 16,570.00 sent by ACC0080.

## T000399: MEDIUM (40/100), status: New
ACC0080 -> ACC0090, 99,300.00 UNSPECIFIED, 2026-11-14 13:23
- Unusually large amount (+25): 99,300.00 UNSPECIFIED is 9.9x the median of 10,000.00.
- Unusual account behaviour (+15): 99,300.00 UNSPECIFIED is 5.8x the usual 17,005.00 sent by ACC0080.

## T000400: MEDIUM (40/100), status: New
ACC0080 -> ACC0090, 99,900.00 UNSPECIFIED, 2026-11-14 13:50
- Unusually large amount (+25): 99,900.00 UNSPECIFIED is 10.0x the median of 10,000.00.
- Unusual account behaviour (+15): 99,900.00 UNSPECIFIED is 5.7x the usual 17,440.00 sent by ACC0080.

## T000402: MEDIUM (40/100), status: New
ACC0080 -> ACC0090, 99,900.00 UNSPECIFIED, 2026-11-14 14:57
- Unusually large amount (+25): 99,900.00 UNSPECIFIED is 10.0x the median of 10,000.00.
- Unusual account behaviour (+15): 99,900.00 UNSPECIFIED is 5.6x the usual 17,850.00 sent by ACC0080.

## T000452: MEDIUM (40/100), status: New
ACC0076 -> ACC0003, 29,100.00 UNSPECIFIED, 2026-11-16 02:58
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0076, each at most 5 min apart.
- Night activity (+5): Transfer during night hours (2:00 local).
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000453: MEDIUM (40/100), status: New
ACC0076 -> ACC0025, 24,700.00 UNSPECIFIED, 2026-11-16 03:01
- Rapid successive transfers (+20): Part of a chain of 5 transfers from ACC0076, each at most 5 min apart.
- Night activity (+5): Transfer during night hours (3:00 local).
- One-to-many transfers (+15): At least 5 distinct recipients in 6 h.

## T000315: MEDIUM (30/100), status: New
ACC0165 -> ACC0149, 279,000.00 UNSPECIFIED, 2026-11-11 18:58
- Unusually large amount (+25): 279,000.00 UNSPECIFIED is 27.9x the median of 10,000.00.
- New account relationship (+5): First transfer from ACC0165 to ACC0149 after 3 earlier transfers.

## T000357: MEDIUM (30/100), status: New
ACC0114 -> ACC0088, 1,850,000.00 UNSPECIFIED, 2026-11-13 11:00
- Unusually large amount (+25): 1,850,000.00 UNSPECIFIED is 185.0x the median of 10,000.00.
- New account relationship (+5): First transfer from ACC0114 to ACC0088 after 3 earlier transfers.

## T000516: MEDIUM (30/100), status: New
ACC0003 -> ACC0206, 49,500.00 UNSPECIFIED, 2026-11-17 17:23
- Unusual account behaviour (+15): 49,500.00 UNSPECIFIED is 7.4x the usual 6,710.00 sent by ACC0003.
- New account relationship (+5): First transfer from ACC0003 to ACC0206 after 7 earlier transfers.
- Near-threshold amount (+10): Amount just below 50000 UNSPECIFIED; review context.

## T000653: MEDIUM (30/100), status: New
ACC0090 -> ACC0199, 49,800.00 UNSPECIFIED, 2026-11-22 12:24
- Unusual account behaviour (+15): 49,800.00 UNSPECIFIED is 9.5x the usual 5,250.00 sent by ACC0090.
- New account relationship (+5): First transfer from ACC0090 to ACC0199 after 4 earlier transfers.
- Near-threshold amount (+10): Amount just below 50000 UNSPECIFIED; review context.

## T000904: MEDIUM (30/100), status: New
ACC0123 -> ACC0059, 196,000.00 UNSPECIFIED, 2026-11-28 14:08
- Unusually large amount (+25): 196,000.00 UNSPECIFIED is 19.6x the median of 10,000.00.
- New account relationship (+5): First transfer from ACC0123 to ACC0059 after 3 earlier transfers.