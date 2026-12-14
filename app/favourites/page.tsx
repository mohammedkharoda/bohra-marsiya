import { Suspense } from "react";
import { Library } from "@/components/Library";
export const metadata = { title: "Your favourites" };
export default function FavouritesPage() {
  return (
    <div className="page">
      <div className="page-heading">
        <p className="eyebrow">YOUR PERSONAL COLLECTION</p>
        <h1>Close to your heart.</h1>
        <p>The recitations you return to, saved on this device.</p>
      </div>
      <Suspense>
        <Library favourites />
      </Suspense>
    </div>
  );
}
