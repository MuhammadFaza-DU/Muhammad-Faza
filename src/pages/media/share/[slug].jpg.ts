import type { APIRoute } from "astro";
import sharp from "sharp";
import { projectPreviews } from "../../../data/project-previews";

export function getStaticPaths() {
  return projectPreviews.map(({ slug, image }) => ({
    params: { slug },
    props: { source: image.path },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const jpeg = await sharp(`public/${props.source}`)
    .jpeg({ quality: 92, chromaSubsampling: "4:4:4" })
    .toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": "image/jpeg" } });
};
