import type { APIRoute } from "astro";
import sharp from "sharp";
import { projectPreviews } from "../../../data/project-previews";

export function getStaticPaths() {
  return projectPreviews.map(({ slug, image }) => ({
    params: { slug },
    props: { image },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const {image} = props;
  const source = sharp(`public/${image.path}`);
  if (image.background) source.resize(image.width, image.height, { fit: "contain", background: image.background });
  const jpeg = await source
    .jpeg({ quality: 92, chromaSubsampling: "4:4:4" })
    .toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": "image/jpeg" } });
};
