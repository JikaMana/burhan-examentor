export interface ScheduleRow {
  subject: string;
  class1: string;
  class2: string;
}

export const SCHEDULE: ScheduleRow[] = [
  {
    subject: "Mathematics",
    class1: "Monday, 5:30 PM to 6:30 PM",
    class2: "Friday, 5:00 PM to 6:30 PM",
  },
  {
    subject: "Further Mathematics",
    class1: "Saturday, 9:00 AM to 10:30 AM",
    class2: "Tuesday, 5:30 PM to 6:30 PM",
  },
  {
    subject: "Literature in English",
    class1: "Saturday, 9:00 AM to 10:30 AM",
    class2: "Tuesday, 5:30 PM to 6:30 PM",
  },
  {
    subject: "English Language",
    class1: "Saturday, 11:30 AM to 1:00 PM",
    class2:
      "No weekday class. Two online tests a week instead (Sunday to Tuesday and Wednesday to Friday)",
  },
  {
    subject: "Biology",
    class1: "Saturday, 2:00 PM to 3:30 PM",
    class2: "Tuesday, 7:30 PM to 8:30 PM",
  },
  {
    subject: "Chemistry",
    class1: "Sunday, 2:00 PM to 3:30 PM",
    class2: "Thursday, 5:30 PM to 6:30 PM",
  },
  {
    subject: "Government",
    class1: "Sunday, 2:00 PM to 3:30 PM",
    class2: "Thursday, 5:30 PM to 6:30 PM",
  },
  {
    subject: "Physics",
    class1: "Sunday, 4:30 PM to 6:00 PM",
    class2: "Wednesday, 5:30 PM to 6:30 PM",
  },
  {
    subject: "Economics",
    class1: "Sunday, 4:30 PM to 6:00 PM",
    class2: "Wednesday, 5:30 PM to 6:30 PM",
  },
];

export const SCHEDULE_NOTE =
  "Class times may change slightly before launch. We confirm your final times before classes start.";
