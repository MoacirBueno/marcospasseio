import { Contato } from "components/Contato";
import { Feed } from "components/Feed";
import { Footer } from "components/Footer";
import { Header } from "components/Header";
import { Slide } from "components/Slide";


export default function Home() {
  return (
    <>
      <Header />
      <Slide />
      <Feed />
      <Contato />
      <Footer />
    </>
  );
}
