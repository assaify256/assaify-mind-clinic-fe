
import { Suspense } from "react";

const time = new Date().toLocaleDateString();

export default function NextAppointmentDate() {
  return (
    <Suspense fallback={<p>Loading</p>}>
      <p className="text-xs">Next: {time}</p>
    </Suspense>
  );
}
