export const INVITATION_DATA = {
  bismillahArabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  bismillahTranslation: 'In the name of Allah, the Most Gracious, the Most Merciful',
  bride: 'Afrah Zameen',
  brideTamil: 'அஃப்ரா ஜமீன்',
  brideFather: 'Mr. Raja Mohamed',
  groom: 'Suhail Ahamed',
  groomTamil: 'சுஹைல் அஹமத்',
  groomFather: 'Mr. Sulthan Ibrahim',
  eventTitle: 'Nikah Ceremony',
  dateDisplay: 'Sunday, 24 January 2027',
  shortDateDisplay: '24 · 01 · 2027',
  timeDisplay: '11:00 AM',
  targetIso: '2027-01-24T11:00:00+05:30',
  venue: 'Grand Marina Hall',
  mapsUrl: 'https://maps.app.goo.gl/4nLfSX7zsNpTpZ7F9',
  duaArabic: 'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
  duaTranslation:
    'May Allah bless you both, shower His blessings upon you, and unite you in goodness.',
} as const;

function formatUtcStamp(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return (
    `${date.getUTCFullYear()}` +
    `${pad(date.getUTCMonth() + 1)}` +
    `${pad(date.getUTCDate())}T` +
    `${pad(date.getUTCHours())}` +
    `${pad(date.getUTCMinutes())}` +
    `${pad(date.getUTCSeconds())}Z`
  );
}

/**
 * Generates and downloads an RFC 5545 compliant .ics calendar invitation
 * for Sunday, 24 January 2027 from 11:00 AM to 1:00 PM IST (05:30Z - 07:30Z).
 */
export function downloadNikahIcs(): void {
  const nowStamp = formatUtcStamp(new Date());

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Afrah Zameen & Suhail Ahamed//Nikah Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:nikah-afrah-zameen-suhail-ahamed-20270124@invitation',
    `DTSTAMP:${nowStamp}`,
    'DTSTART:20270124T053000Z',
    'DTEND:20270124T073000Z',
    'SUMMARY:Nikah of Afrah Zameen & Suhail Ahamed',
    `LOCATION:${INVITATION_DATA.venue} (${INVITATION_DATA.mapsUrl})`,
    `DESCRIPTION:With the blessings of the Almighty\\, Mr. Raja Mohamed & Family invite you to the Nikah Ceremony of Afrah Zameen & Suhail Ahamed (Son of Mr. Sulthan Ibrahim & Family).\\n\\nDate: ${INVITATION_DATA.dateDisplay}\\nTime: ${INVITATION_DATA.timeDisplay}\\nVenue: ${INVITATION_DATA.venue}\\nDirections: ${INVITATION_DATA.mapsUrl}`,
    `URL:${INVITATION_DATA.mapsUrl}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const icsContent = `${lines.join('\r\n')}\r\n`;
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = 'Afrah-and-Suhail-Nikah.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 1000);
}
