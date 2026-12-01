import Github, { githubFallback, githubInfoLoader } from "../src/components/Github/Github";

export default function GithubPage({ githubData }) {
  return <Github data={githubData} />;
}

export async function getStaticProps() {
  try {
    const githubData = await githubInfoLoader();
    return { props: { githubData }, revalidate: 3600 };
  } catch (error) {
    return { props: { githubData: githubFallback }, revalidate: 3600 };
  }
}
