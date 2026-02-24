import { Heart } from 'lucide-react';

export default function App() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'apology-letter'
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-3xl mx-auto">
          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-center mb-12 text-gray-900 tracking-tight">
            Sorry Nish
          </h1>

          {/* Letter Content */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-10 space-y-6 text-gray-800 leading-relaxed">
            <p>
              Hey, i am sorry that i got angry that day i got really mad after seeing what u did like u just make me feel like i am talking to someone when i called u again that night i thought u r making me jealous and shit by doing so and i felt very disrespected by this coz i came to just to say few things i wanted to say i sorry about that adding thing i just got really jealous bcz u added him and ur friends were saying that is he ur boyfriend and shit and on top u fought with me for it so yea i got really upset and now after u got in touch with ur friend u wont comeback like usual bcz everytime we came back to eachother bcz we were lonely from my side it was love i didnt even feel like talking to anyone in that period of time its not like i am insecure i mean i was more of a jealous bcz who wouldnt u did too u removed bunch of my female friends in car that day but okay i am cool i cnnt make u insecure about others not who i am i knw u r very arrogant to even admit it but u knw it idk at first when we started seeing each other i was really okay i was in my head but when all these happened about finding out some of ur thing ur mother said no to me and all made me kick in my past trauma about abandonment issue fear of left out that make me very crazy u knw it i didnt give a fuck when that guy got necklace for u lol but yea so i was really cool but these things made me doubt my self and after everything that happened past couple of months our bunch of breakup made me more crazier me not seeing u and shit so yea i fucked up alot and also u r so easily letting me go like joyal u can go marry someone of i like her i knw u were being practical but common on other person's mind it gives signal like why she is letting me leave is it that easy for her to letting me go then what kind of relationship i am in on top u brokeup on my parents anniversary and the next day they were going for vacation so i was all alone u knw it so yea i got really angry i was all alone i cry all day knowing neither u will comeback this time or i will try to convince u coz what happened was not acceptable i cnnt sleep i lost my appetite i lost like 5-6 kgs in past couple of months i am thinking about starting sleeping pills its been 5-4 days since i last slept so yea i am fucked
            </p>

            <p>
              I am sorry that i always stop u from drinking and all i never drank so idk how does it feel my drinking perspective is from movie only and family guy here is the link of that video{' '}
              <a
                href="https://youtu.be/eirq4laOhcU?si=osyc7c04v8npJszh"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-700 hover:text-amber-900 underline font-medium transition-colors"
              >
                https://youtu.be/eirq4laOhcU?si=osyc7c04v8npJszh
              </a>{' '}
              sorry i am just trying to say human get scared of something they never experience
            </p>

            <p>
              I love u the hardest i care for u i cooked for u i made bunch of desserts not bcz i love it i mean i do love it but i was more intrested making it for u than myself i did everything for u with my heart nd i also made u cry alot i am sorry for that incase in future u get into any kind of trouble u can call me or text me i will help u if u r single coz its man's job i knw u r fucking angry af rn u wont even reply but for future like years later and i could not love u 100% nishi coz of family and shit also u were really pussy so i cnnt didnt do much in this otherwise i would die for u.
            </p>

            <p>
              I knw u wanted someone like that guy from office but sadly ihvnt watched it so i can never be him i was more of a stephen strange( dr strange) arrogant, one punch joke, cnnt think before speaking, insult others, dnt take anyone serious mf is just like me fr but he will do everything for his love just like me when i said i will fight even gods for u i mean it from my heart i mean it.
            </p>

            <p>
              I made u my world so when u leave me i feel like my whole world is gone which is wrong i should not overcommit but everything i did i did out of love I am sorry for saying things few days ago u can keep my gift if u havnt thrown it yet idk u r very angry person so u might've throw it but yea i did love u fullest and i made bunch of mistakes aswell we tried to fix it aswell but KHAIR but we both r very toxic for eachother u say bad words i do bad things so yea try to remember me as a good guy and i told deval to remove u from ig she didnt agree but i convinced her anyways u told me when u start ur career rishto moklvaje mne idk that will work now aswell or not.
            </p>

            <p>
              And dont hate ur father he is good person he isnjust going through some phase rn but he do love ur mother even u forgot about valentine but he did not and I ordered bunch of lipgloss for u in this valentine i thought i will give u in person but we didnt meet the moment u canceled meeting and went to ur masi's place with pari i knew breakup is coming lol i kind of observed every move and this mfs amazon aint even taking it back if possible forgive me and stop listening to gods its such a bs like fuck god why r u asking him for ur life decision i dont believe in that level u kind of made me believe in it more but i feel like its crazy thing to do u r like Bhuva and shit asking god with chit saying yes and no its such a bs thing to do lmao
            </p>

            <p>
              And yea u if u found someone u should start seeing him or her idk u mightve turn gaybo after me i knw u wont be able to find someone good looking as me but looks isnt everything being good person matters aswell i have to work on my self before start seeing someone so i wont make mistakes again i am like ironman coz ironman always learn from his mistakes (ig knowledge) so yea i love you babe i do i still do there is very low percentage that u will read all but yea i do owe u this one after everything we did for eachother
            </p>

            {/* Highlighted Last Paragraph */}
            <div className="bg-amber-100 border-l-4 border-amber-600 p-6 rounded-r-lg shadow-md">
              <p className="font-medium text-gray-900">
                If we never meet again i hope you will be happy for rest of your life, thank you and i love you for the last time no matter where life takes us apart of me always hold on to you maybe in another life under diffrent sky we will find out way to each other till than take care MY ALMOST FOREVER
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-700 text-sm">
        <p className="flex items-center justify-center gap-1">
          © {currentYear} • Built with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-700 hover:text-amber-900 font-medium transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
