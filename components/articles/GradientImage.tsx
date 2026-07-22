import { getArticleGradient } from "@/utils/gradient";

interface Props {
  slug: string;
}


export default function GradientImage({ slug }: Props) {
  return (
    <div className={`h-20 w-full bg-gradient-to-r rounded-t ${getArticleGradient(slug)}`} />
  );
}