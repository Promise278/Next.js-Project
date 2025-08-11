import Image from "next/image";
import Nav from "./navbar/Nav";
import Main from "./hero/Main";
import Main2 from "./hero2/Main";

export default function Home() {
  return (
    <div>
      <Nav />
      <Main />
      <Main2 />
    </div>
  );
}
