import MuxPlayer from "@mux/mux-player-react";
import Link from "next/link";

export default async function VideoPage({params}: {params: Promise<{id: string}>}) {
  const { id } = await params;
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen gap-4 w-full max-w-3xl flex-col items-center py-16 px-6 bg-white dark:bg-black sm:items-start">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          Video Page {id}
        </h1>
        <Link href="/"> {"<<< Go back home"}</Link>
        <MuxPlayer
          playbackId="a4nOgmxGWg6gULfcBbAa00gXyfcwPnAFldF8RdsNyk8M"
          poster={''}
          metadata={{
            video_id: "video-id-54321",
            video_title: "Test video title",
            viewer_user_id: "user-id-007",
          }}
        />
      </main>
    </div>  
  );
}