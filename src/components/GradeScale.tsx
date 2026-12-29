const GRADES = [
  { grade: "F", from: 0, span: "col-span-25" },
  { grade: "D", from: 25, span: "col-span-20" },
  { grade: "C", from: 45, span: "col-span-15" },
  { grade: "B", from: 60, span: "col-span-15" },
  { grade: "B+", from: 75, span: "col-span-10" },
  { grade: "A", from: 85, span: "col-span-10" },
  { grade: "A+", from: 95, span: "col-span-5 flex flex-col items-end" },
];

/** 0 to 100 points, every grade as wide as its share. */
export function GradeScale() {
  return (
    <div>
      <div className="grade-bar h-4 rounded-full" aria-hidden="true" />
      <ol className="mt-4 grid grid-cols-[repeat(100,minmax(0,1fr))]">
        {GRADES.map(({ grade, from, span }) => (
          <li key={grade} className={span}>
            <span className="font-display text-xl font-semibold sm:text-2xl">{grade}</span>
            <span className="block text-sm text-soft"><span className="sr-only">from </span>{from}<span className="sr-only"> points</span></span>
          </li>
        ))}
      </ol>
    </div>
  );
}
