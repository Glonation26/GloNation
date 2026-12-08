# ✏️ How to edit the GloNation website

You don't need to know how to code. Almost everything is in **two files**:

| To change… | Open this file |
|---|---|
| Products, prices, sizes, codes, buy links, photos | **content.js** |
| Bundle deals and memberships | **content.js** |
| Email, Instagram, TikTok, Facebook links | **content.js** (at the top) |
| Any sentence, heading or button on the site (English + Spanish) | **text.js** |
| Photos | the **photos** folder |

⛔ **Don't edit index.html** unless you know HTML. It's the design.

---

## How to edit a file on GitHub
1. Go to the repository and click the file name (for example **content.js**).
2. Click the **✏️ pencil** icon at the top right of the file.
3. Press **Ctrl + F** to find what you want to change.
4. Make your change.
5. Click **Commit changes…**, type a short note (like "Change hat price to 24.99"), and click **Commit changes** again.
6. Wait about 2 minutes, then refresh the live website to check it.

## The 4 golden rules
1. Only change the words **inside "quote marks"** and the **numbers**.
2. Never delete a **comma `,`**, **quote mark `"`** or **bracket `{ } [ ]`**.
3. Prices are just numbers: `29.99` ✅ — not `"$29.99"` ❌
4. Update **both** `en:` (English) and `es:` (Spanish).

If the website shows a ⚠️ message saying it "couldn't read content.js" or "text.js", one of the rules got broken. See **Undo a mistake** below.

---

## Common tasks

### Change a price
In **content.js**, find the product's code (for example `HT-AD-GL-004`) and change the number after `price:`.
```
{ size: { en: "Adjustable", es: "Ajustable" }, code: "HT-AD-GL-004", price: 24.99 },
```

### Change a buy button link
In **content.js**, find the product and replace the link after `buyLink:`. Keep the quote marks around it.

### Add a size
Copy an existing size line, paste it right below, and change the size, code and price. Keep the comma at the end.
```
        { size: "S", code: "RS-SM-GL-030", price: 39.99 },
```

### Remove a product
Delete everything from that product's opening `{` down to its matching `},` (one whole block). Easiest: delete from the `category:` line's `{` above it, to the `},` just before the next `{`.

### Add a product
Copy a whole product block (from `{` to `},`), paste it right after another product's `},`, and change everything inside: category, names, description, buy link, photos and sizes.

### Change or add a photo
1. Open the **photos** folder → **Add file → Upload files** → drag in your image → **Commit changes**.
   Tip: use a short name with no spaces, like `hat-blue.jpg`. Square photos look best.
2. In **content.js**, put the file name in the product's `photos:` list:
```
      photos: ["hat.webp", "hat-blue.jpg"],
```
The first photo is the one shown first.

### Add a bundle's Buy on VE link
In **content.js**, scroll to `bundles:`. Paste the link between the quote marks after `buyLink:`. The Buy on VE button appears once there's a link (an empty `""` keeps it hidden). The same works for any product.
```
      buyLink: "https://portal.veinternational.org/buybuttons/...",
```

### Change a membership perk or price
In **content.js**, scroll to `memberships:`. Edit the `perks` lists (English `en:` and Spanish `es:`) or the `price:` number.

### Change website text
In **text.js**, press Ctrl+F, search for the sentence, and change the words in quotes for both `en:` and `es:`.

### Change your email or social links
At the top of **content.js**, under `site:`. Change both the `name` (what people see) and the `link`.

---

## Undo a mistake
1. Open the file you edited (for example **content.js**).
2. Click **History** (top right, clock icon).
3. Click the last version that worked, then the **`< >`** button ("Browse repository at this point") and open the same file.
4. Click the **copy** icon (Copy raw file).
5. Go back to the current file → ✏️ pencil → select all (Ctrl + A) → paste (Ctrl + V) → **Commit changes**.

## Working as a team
- Agree on **one person editing at a time**, so nobody overwrites someone else's changes.
- Write clear commit notes so the team knows what changed.
- Add teammates in **Settings → Collaborators → Add people**.

---
*This website is for Virtual Enterprise educational purposes only.*
