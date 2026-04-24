import Titulo from "../../components/Titulo";
import Paragrafo from "../../components/Paragrafo";
import { GithubSecao } from "./styles";

const Sobre = () => (
  <section>
    <Titulo fontSize={16}>Sobre mim</Titulo>
    <Paragrafo tipo="principal">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit praesentium ut ipsa adipisci nisi? Suscipit nihil enim
      facilis optio fugit, incidunt magnam inventore illum voluptatem officia, laboriosam eos libero nobis!
    </Paragrafo>
    <GithubSecao>
      <img src={`https://github-readme-stats.vercel.app/api?username=Alexandre-Ch&show_icons=true&theme=dracula&include_all_commits=true&count_private=true&token=${process.env.REACT_APP_GITHUB_TOKEN}`}/>
      <img src={`https://github-readme-stats.vercel.app/api/top-langs/?username=Alexandre-Ch&layout=compact&langs_count=7&theme=dracula&token=${process.env.REACT_APP_GITHUB_TOKEN}`}/>
    </GithubSecao>
  </section>
)

export default Sobre
