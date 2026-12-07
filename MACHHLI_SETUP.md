# Machhli theme: store setup

The theme code is in this repo. These are the parts that live in the Shopify admin and can't be committed. Shopify ignores this file because it sits at the repo root.

## 1. Connect the theme
Online Store → Themes → Add theme → Connect from GitHub → `Griz-sys/machhli-theme`, branch `main`.
Preview it, then publish when ready. Edits in the theme editor are committed back to `main`, so run `git pull` before working locally.

## 2. Products
| Field | Values |
|---|---|
| Product type | `Bikini`, `Monokini` (one-pieces too), `Set`, `Sarong`, `Cover-up`, `Outerwear` |
| Options | `Size` (XS–XL), plus `Color` if a style comes in several colours |
| Tags (optional) | `swim` or `resort`, only if a product doesn't fit the type rules |

## 3. Collections (Products → Collections → Create, type "Automated")
| Collection | Handle | Conditions (match **any**) |
|---|---|---|
| Swim | `swim` | Product type = Bikini / Monokini / Set |
| Resort | `resort` | Product type = Sarong / Cover-up / Outerwear |
| Bikini | `bikini` | Product type = Bikini |
| Monokini & One-piece | `monokini` | Product type = Monokini |

Give each collection an image. The collection banner and the home split section use it.

## 4. Product metafields (Settings → Custom data → Products → Add definition)
| Name | Namespace & key | Type | Notes |
|---|---|---|---|
| Coverage | `custom.coverage` | Single line text, **Limit to preset choices**: Minimal, Moderate, Full | Turn on Storefront access. Drives the badge, home tiles and filter |
| Fabric | `custom.fabric` | Multi-line text | Product page accordion |
| Care | `custom.care` | Multi-line text | Product page accordion |
| Fit notes | `custom.fit_notes` | Multi-line text | Optional |
| Size guide | `custom.size_guide` | Page reference | Optional, overrides the default size guide page for this product |
| Complete the look | `custom.complete_the_look` | Product, **list** | Optional. Empty means automatic recommendations |

## 5. Filters (Shopify Search & Discovery app → Filters)
Add: Availability, Price, Product type, Size (option), Color (option), Coverage (product metafield).
The coverage tiles link to `/collections/swim?filter.p.m.custom.coverage=Minimal` and so on, so the filter must exist and the values must match exactly.

## 6. Review metaobject (Settings → Custom data → Metaobjects → Add definition)
Name **Review**, type `review`, **Storefronts access: on**.
| Field | Key | Type |
|---|---|---|
| Name | `name` | Single line text (required) |
| City | `city` | Single line text |
| Photo | `photo` | File (images) |
| Rating | `rating` | Integer, min 1, max 5 (the Rating type also works) |
| Quote | `quote` | Multi-line text |
| Product | `product` | Product reference |
| Trip / location | `trip` | Single line text |

Add entries under Content → Metaobjects → Review. Until there's at least one, the home teaser and the Escape page show clearly marked sample cards.

## 7. Pages (Online Store → Pages)
- **Escape**: handle `escape`, theme template `page.escape`
- **Size Guide**: handle `size-guide`, put the size chart table in the content
- Shipping, Returns & Exchanges, FAQs, Contact (template `page.contact`)
- Policies: Settings → Policies (Privacy, Terms, Refund, Shipping)

## 8. Menus (Online Store → Navigation)
- **Main menu** (`main-menu`): SWIM → Swim collection · RESORT → Resort collection · ESCAPE → Escape page
- **Footer menu** (`footer`): Shipping · Returns & Exchanges · Size Guide · Contact · FAQs · Privacy Policy · Terms of Service
  (the hamburger drawer reuses this menu for its extra links)

## 9. Theme settings (Customize → Theme settings)
- Social media: Instagram URL (used by the social banner and footer)
- Colour schemes show in the editor as "Scheme 1–10":
  1 Light · 2 Red · 3 Blue · 4 Cocoa · 5 Sun · 6 Olive · 7 Sage · 8 Berry · 9 Lime · 10 White
- Machhli brand: font toggles, brand palette, SVG logo and icon switches

## 10. Assets still needed (placeholders until then)
| File | Then turn on |
|---|---|
| `assets/logo-wordmark.svg`, `assets/logo-monogram.svg` (fill `currentColor`, under 15 KB) | Theme settings → Logo → Use SVG logo files |
| `assets/icon-mh-sun.svg`, `-chilli`, `-starfish`, `-citrus`, `-smile` | Machhli brand → Use SVG brand icons |
| `assets/clarendon-black.woff2` (licensed webfont) | Machhli brand → Use Clarendon Black |

## Notes
- **Shop the look** adds the pieces at their normal prices. For a real set price, use the Shopify Bundles app or an automatic discount.
- **Reviews app**: the Escape wall is curated (metaobjects). For verified buyer reviews, star ratings and review-request emails, install Judge.me (free plan is fine) once orders come in, then add its block to the "Machhli reviews app" section on the Escape page. You don't need it for launch.
