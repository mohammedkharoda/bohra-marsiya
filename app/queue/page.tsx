import { QueueList } from "@/components/QueueList";
export const metadata = { title: "Your queue" };
export default function QueuePage() {
  return (
    <div className="page">
      <div className="page-heading">
        <p className="eyebrow">LET ONE VERSE LEAD TO ANOTHER</p>
        <h1>Your listening queue.</h1>
        <p>A continuous thread of recitations, in the order you choose.</p>
      </div>
      <QueueList />
    </div>
  );
}
