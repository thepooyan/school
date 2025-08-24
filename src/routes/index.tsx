import { sendRedirect } from "vinxi/http";

export default function Home() {
  sendRedirect("/Login")
  return (
    <main>
      Home
    </main>
  );
}
