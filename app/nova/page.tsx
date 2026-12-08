import { redirect } from "next/navigation";

// A prévia virou a home: links antigos de /nova vão para a "/".
export default function NovaHome() {
  redirect("/");
}
