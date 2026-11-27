import { classes } from "./classes";
import { trainers } from "./trainers";

/**
 * Weekly timetable. SAMPLE CONTENT: replace with the real timetable.
 * Each session references a class id (classes.js) and trainer id (trainers.js).
 */
export const days = [
  { id: "mon", short: "Mon", full: "Monday" },
  { id: "tue", short: "Tue", full: "Tuesday" },
  { id: "wed", short: "Wed", full: "Wednesday" },
  { id: "thu", short: "Thu", full: "Thursday" },
  { id: "fri", short: "Fri", full: "Friday" },
  { id: "sat", short: "Sat", full: "Saturday" },
  { id: "sun", short: "Sun", full: "Sunday" },
];

const sessions = [
  { day: "mon", time: "07:00", classId: "pilates", trainerId: "trainer-1" },
  { day: "mon", time: "12:15", classId: "functional", trainerId: "trainer-2" },
  { day: "mon", time: "18:30", classId: "strength", trainerId: "trainer-3" },
  { day: "tue", time: "07:30", classId: "yoga", trainerId: "trainer-1" },
  { day: "tue", time: "17:45", classId: "hiit", trainerId: "trainer-2" },
  { day: "tue", time: "19:00", classId: "pilates", trainerId: "trainer-3" },
  { day: "wed", time: "07:00", classId: "strength", trainerId: "trainer-3" },
  { day: "wed", time: "12:15", classId: "yoga", trainerId: "trainer-1" },
  { day: "wed", time: "18:30", classId: "functional", trainerId: "trainer-2" },
  { day: "thu", time: "07:30", classId: "pilates", trainerId: "trainer-1" },
  { day: "thu", time: "17:45", classId: "strength", trainerId: "trainer-3" },
  { day: "thu", time: "19:00", classId: "yoga", trainerId: "trainer-2" },
  { day: "fri", time: "07:00", classId: "hiit", trainerId: "trainer-2" },
  { day: "fri", time: "12:15", classId: "pilates", trainerId: "trainer-1" },
  { day: "fri", time: "17:30", classId: "functional", trainerId: "trainer-3" },
  { day: "sat", time: "09:00", classId: "pilates", trainerId: "trainer-1" },
  { day: "sat", time: "10:15", classId: "strength", trainerId: "trainer-3" },
  { day: "sat", time: "11:30", classId: "yoga", trainerId: "trainer-2" },
  { day: "sun", time: "09:30", classId: "yoga", trainerId: "trainer-1" },
  { day: "sun", time: "11:00", classId: "functional", trainerId: "trainer-2" },
].map((session, index) => {
  const cls = classes.find((c) => c.id === session.classId);
  const trainer = trainers.find((t) => t.id === session.trainerId);
  return {
    id: `session-${index}`,
    ...session,
    className: cls.name,
    duration: cls.duration,
    level: cls.level,
    trainerName: trainer.name,
  };
});

export const getSessionsForDay = (dayId) =>
  sessions
    .filter((session) => session.day === dayId)
    .sort((a, b) => a.time.localeCompare(b.time));
