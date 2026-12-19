import { createClient } from "next-sanity";
import {
  isSanityConfigured,
  sanityApiVersion,
  sanityDataset,
  sanityProjectId,
} from "../env";

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId: sanityProjectId,
      dataset: sanityDataset,
      apiVersion: sanityApiVersion,
      useCdn: false,
    })
  : null;

export const SITE_CONTENT_GROQ = `{
  "settings": *[_type == "siteSettings"][0]{
    seoTitle,
    seoDescription,
    heroEyebrow,
    heroHeadlineLine1,
    heroHeadlineAccent,
    heroSubline,
    heroBakeStatus,
    storyHeadlineLine1,
    storyHeadlineAccent,
    storyBody,
    "heroVideoUrl": heroVideoFile.asset->url,
    "heroPosterUrl": heroPosterImage.asset->url,
    "storyImage1Url": storyImage1.asset->url,
    "storyImage2Url": storyImage2.asset->url,
    "storyImage3Url": storyImage3.asset->url,
    "bakeryPastryUrl": bakeryPastryImage.asset->url,
    "bakeryBreadUrl": bakeryBreadImage.asset->url,
    "bakeryCakeUrl": bakeryCakeImage.asset->url,
    "beverageCoffeeUrl": beverageCoffeeImage.asset->url,
    "beverageTeaUrl": beverageTeaImage.asset->url,
    "beverageBlendedUrl": beverageBlendedImage.asset->url
  },
  "menuItems": *[_type == "menuItem"] | order(_createdAt desc){
    "id": _id,
    category,
    name,
    price,
    description,
    note,
    allergens
  },
  "locations": *[_type == "cafeLocation"] | order(city asc){
    "id": _id,
    city,
    neighborhood,
    address,
    hours,
    phone,
    features
  }
}`;
