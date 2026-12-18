import assert from "node:assert/strict";
import { it } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FormuesbyggerProfile } from "../components/formuesbyggere/FormuesbyggerProfile";
import { formuesbyggere } from "../data/formuesbyggere";
import { getFormuesbyggerArticle } from "../data/formuesbygger-articles";

it("viser kildelenker som klikkbare lenker på profilene", () => {
  const leaks: string[] = [];
  let checkedNorthug = false;
  for (const profile of formuesbyggere) {
    const article = getFormuesbyggerArticle(profile.slug);
    if (!article) continue;
    const html = renderToStaticMarkup(createElement(FormuesbyggerProfile, { profile, article, related: [] }));
    const raw = html.replace(/<[^>]*>/g, "").match(/\[[^\]]+\]\([^)]+\)|\$\{[^}]+\}/g);
    if (raw) leaks.push(profile.slug + " " + raw.join(", "));
    if (profile.slug === "petter-northug") {
      checkedNorthug = /avsluttet Uno-X sponsoravtalen, ifølge <a href="https:\/\/e24\.no\/privatoekonomi\/i\/ALOv7r\/[^"]+"[^>]*>E24<\/a>/.test(html);
    }
  }
  assert.deepEqual(leaks, []);
  assert(checkedNorthug);
});
