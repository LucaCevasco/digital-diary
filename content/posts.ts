// One post per idea. Bodies are keyed by language — a post shows in the
// language the reader picked, and falls back to whatever it was written in.

import { LANGS, type Lang } from '@/lib/i18n'
import type { ExperimentId } from '@/content/projects'
import type { StaticImageData } from 'next/image'
import melencolia from '@/public/images/posts/melencolia-durero.webp'
import drawbridge from '@/public/images/posts/piranesi-drawbridge.webp'
import aeolipile from '@/public/images/posts/heron-aeolipile.webp'
import keats from '@/public/images/posts/keats-severn-scott.webp'
import bookworm from '@/public/images/posts/spitzweg-bookworm.webp'

export type PostCategory = 'technology' | 'thinking' | 'literature'

export type PostBody = {
  title: string
  excerpt: string
  projects?: Partial<Record<ExperimentId, string>>
  content: string // markdown
}

export interface Post {
  id: string
  slug: string
  date: string
  categories: PostCategory[]
  cover: { src: StaticImageData; credit: string; source?: string }
  featured?: boolean
  /** At least one language. Missing ones fall back in `localize()`. */
  body: Partial<Record<Lang, PostBody>>
}

export const posts: Post[] = [
  {
    id: '6',
    slug: 'panico-ingenieros-olvidaron-crear',
    date: '2026-10-12',
    categories: ['technology', 'thinking'],
    cover: {
      src: melencolia,
      credit: 'Albrecht Dürer, Melencolia I (1514)',
    },
    featured: true,
    body: {
      es: {
        title: 'Pierre Menard, programador',
        excerpt: 'En el cuento de Borges, Menard escribe el mismo Quijote que Cervantes. ¿Qué cambia si una máquina y yo escribimos el mismo programa?',
        projects: {
          pietro: 'Las expresiones de Pietro están dibujadas en blanco y negro, píxel por píxel.',
          'meme-garden': 'En esta simulación se puede seguir el recorrido de una idea entre generaciones de agentes.',
          'silk-monad': 'En la Ruta de la Seda de Minecraft, los mercaderes negocian por su cuenta.',
        },
        content: `Estamos viendo un pánico general en la creación de contenido ingenieril y científico, y esto se está viendo inclusive en la matemática. Hasta llegué a leer personas preocupadas porque la matemática podría no existir más en 50 años.

Me pregunto, para esas personas, ¿qué significaba la matemática en primer lugar? Como para los ingenieros de software que se preocupan por su trabajo… ¿qué significaba crear software en primer lugar?

Me sorprende la falta de comprensión que muchos parecen tener de su propia profesión. Se habla de lo que hacemos como si fuera un trabajo puramente lógico, como si el único propósito de un matemático fuera demostrar teoremas o el de un ingeniero producir software que cumpla determinadas especificaciones. Y si mañana una máquina puede hacer eso más rápido y más barato, entonces pareciera que ya no queda nada por hacer.

Pero, como muchos matemáticos (todavía) recuerdan, el pensamiento racional puede ir desde la punta más científica y empírica posible hasta la punta más humanista y artística que existe. Prácticamente, estamos frente a disciplinas donde la intervención humana ES parte del sabor que buscamos. No programamos solamente pensando en un *outcome*, hay un camino que queremos recorrer de manera bella. No buscamos solamente nuevas *proofs* matemáticas, buscamos elegancia, comprensión y dirección.

Una demostración matemática puede ser completamente correcta y, aun así, no resultar particularmente interesante. Otra puede llegar exactamente a la misma conclusión, pero hacerlo de una manera que nos permita comprender relaciones que antes no veíamos. Lo mismo pasa con el software. Dos sistemas pueden resolver exactamente el mismo problema, y aun así representar ideas completamente diferentes sobre cómo resolverlo, qué priorizar y qué posibilidades dejar abiertas.

En definitiva, no estamos solamente resolviendo problemas. Muchas veces estamos decidiendo cuáles vale la pena resolver, y esa decisión también es parte de la creación.

> These future mathematicians will have much to do. After all, Litt added, “there’s no amount of well-writtenness that lets you understand math.” They’ll have to rewrite AI proofs, find more elegant arguments, come up with theories and frameworks and definitions, ask questions, formulate new conjectures, develop a sense of what’s interesting and important. They’ll be the ones building research programs, creating communities around certain ideas, and passing that knowledge on to others. (I am reminded of the literary theorist Roland Barthes’ famous 1967 essay “The Death of the Author,” in which he argues that it is the reader, and not the writer, who has ultimate control and agency in actively creating a work’s meaning.)
>
> — *Is AI the End of Math as We Know It?*, Quanta Magazine

Citando esto, recuerdo cómo Borges mismo decía (parafraseando a mi manera e interpretación) que hay prácticamente la misma cantidad de libros que lectores dispuestos a sentirse interpelados. Creía firmemente que la interpretación del lector cambia el libro. En su cuento *Pierre Menard, autor del Quijote*, Borges ilustra esto a la perfección. Menard escribe, palabra por palabra, fragmentos del *Quijote* de Cervantes en el siglo XX. Borges argumenta que, aunque el texto es exactamente idéntico, el Quijote de Menard resulta mucho más rico y complejo porque se lee desde un contexto histórico, filosófico y literario totalmente distinto.

Y creo que esto tiene muchísimo que ver con lo que estamos viviendo. Si dos textos idénticos pueden significar cosas diferentes, ¿por qué pensaríamos que el valor de crear software está únicamente en el código producido? ¿Por qué reduciríamos la matemática a la cantidad de teoremas demostrados?

Incluso si una IA pudiera producir el mismo resultado que nosotros, todavía quedaría todo un mundo de interpretación alrededor de ese resultado. Qué hacemos con él, cómo lo entendemos, por qué nos interesa, cómo lo relacionamos con otros problemas y qué nuevas preguntas nos permite hacer.

Entiendo que un matemático que pasaba sus días copiando y pegando inferencias de un lado a otro no necesariamente sienta esto, o que un programador que solamente movía cajas de CSS según el diseño dado piense que está acabado. Pero creo que el problema está en haber reducido la profesión a esas tareas en primer lugar. Me cuesta entender que confundamos la automatización de esas tareas con la desaparición de la disciplina misma. La profesión, como con la interpretación de un libro, pasa también por darle tu camino, tu elegancia, a la solución del problema buscado. Y muchas veces, inclusive, por darte cuenta de que el problema que te pidieron resolver no era realmente el problema que valía la pena resolver.

No soy necio, sé que estamos en empresas, buscamos revenue y minimizar costos. No pienso que estemos haciendo cuadros de arte. También sé que una cosa es que la ingeniería siga teniendo valor como actividad humana y otra muy distinta es que el mercado siga necesitando la misma cantidad de ingenieros. No creo que haya garantías en ese sentido, ni que la creatividad por sí sola asegure un puesto de trabajo.

Pero sí creo genuinamente que todo lo que estemos haciendo como ingenieros que tenga un impacto medianamente importante necesita elegancia, necesita creatividad y, sobre todo, dirección humana. Inherentemente lo buscamos como consumidores, como creadores y como parte de la sociedad.

¿Cuántas copias de Coinbase se podrían *vibecodear* en unos días? ¿Cuántos Minecraft dentro de Skyrim? Podemos generar infinitas variaciones de cosas que ya conocemos, pero eso no significa que estemos creando algo interesante. Como consumidores, muchas de esas cosas no nos generan más que un par de minutos de contenido basura en formato short. No necesariamente estamos agregando valor por el simple hecho de producir más.

Y tampoco digo que una IA no pueda crear algo bello o interesante. Seguramente pueda, y probablemente cada vez mejor. Pero eso no elimina nuestra capacidad de interpretar, de elegir qué nos interpela y de construir a partir de eso. El hecho de que una máquina pueda producir una solución no significa que hayamos perdido el interés en explorarla nosotros mismos, ni que todas las soluciones posibles sean igualmente valiosas.

Por último, para todos mis compañeros preocupados por la profesión, les recomiendo que busquen su propia filosofía, que encuentren qué los interpela y cómo eso puede interpelar a otros, que interpreten el producto que están construyendo. Que no se limiten a implementar funcionalidades, sino que intenten entender qué están construyendo, para quién y por qué. Que aporten algo propio al proceso.

No tengo ninguna duda de que esa diversidad de perspectivas es necesaria para construir mejores productos. No sé si el mercado siempre la va a compensar, pero sí creo que es una de las mejores maneras que tenemos de seguir generando valor, y de disfrutar un poco más lo que hacemos en el camino.

Nunca se pudieron resolver problemas a la velocidad actual. Se está abriendo frente a nosotros un abanico de posibilidades que hace unos años hubiera sido impensable y, aun así, la voluntad y la motivación parecen estar tocando pisos mínimos.

Y quizás ahí esté lo más extraño de todo esto. Tenemos más herramientas que nunca para crear y, sin embargo, pareciera que estamos perdiendo las ganas de hacerlo. Como si el hecho de poder llegar más rápido a un resultado nos hiciera olvidar por qué queríamos llegar ahí en primer lugar.

Propongo volver a jugar, volver a enamorarse del proceso de creación. Aprovechar que ahora podemos construir cosas que antes parecían imposibles, hacernos nuevas preguntas, probar ideas absurdas, equivocarnos, encontrar caminos que nadie nos pidió recorrer.

Porque si algo nos permite esta nueva capacidad de resolver problemas, es justamente tener más espacio para elegir cuáles queremos resolver y cómo queremos hacerlo.

Y bloque a bloque, creo que todos podemos construir un panorama mucho más bello.`,
      },
      en: {
        title: 'Pierre Menard, Programmer',
        excerpt: 'In Borges’s story, Menard writes the same Don Quixote as Cervantes. What changes if a machine and I write the same program?',
        projects: {
          pietro: 'Pietro’s expressions are drawn pixel by pixel in black and white.',
          'meme-garden': 'You can follow a single idea across generations of agents in this simulation.',
          'silk-monad': 'The merchants on this Minecraft Silk Road negotiate their own deals.',
        },
        content: `We are seeing a general panic around engineering and scientific work, and it is showing up even in mathematics. I have even read people worried that mathematics might no longer exist in 50 years.

I wonder, for those people, what did mathematics mean in the first place? Same for the software engineers worried about their jobs… what did creating software mean in the first place?

I am surprised by how little understanding many seem to have of their own profession. We talk about what we do as if it were purely logical work, as if the only purpose of a mathematician were to prove theorems, or of an engineer to produce software that meets certain specifications. And if tomorrow a machine can do that faster and cheaper, then it seems there is nothing left to do.

But, as many mathematicians (still) remember, rational thought can range from the most scientific and empirical end possible to the most humanistic and artistic end there is. We are practically dealing with disciplines where human intervention IS part of the flavor we are after. We don't program thinking only about an *outcome*; there is a path we want to walk beautifully. We don't look only for new mathematical *proofs*; we look for elegance, understanding and direction.

A mathematical proof can be completely correct and still not be particularly interesting. Another can reach exactly the same conclusion, but in a way that lets us understand relationships we couldn't see before. The same happens with software. Two systems can solve exactly the same problem and still represent completely different ideas about how to solve it, what to prioritize and which possibilities to leave open.

In the end, we are not just solving problems. Often we are deciding which ones are worth solving, and that decision is also part of creating.

> These future mathematicians will have much to do. After all, Litt added, “there’s no amount of well-writtenness that lets you understand math.” They’ll have to rewrite AI proofs, find more elegant arguments, come up with theories and frameworks and definitions, ask questions, formulate new conjectures, develop a sense of what’s interesting and important. They’ll be the ones building research programs, creating communities around certain ideas, and passing that knowledge on to others. (I am reminded of the literary theorist Roland Barthes’ famous 1967 essay “The Death of the Author,” in which he argues that it is the reader, and not the writer, who has ultimate control and agency in actively creating a work’s meaning.)
>
> — *Is AI the End of Math as We Know It?*, Quanta Magazine

Quoting this, I remember how Borges himself said (paraphrasing in my own way and interpretation) that there are practically as many books as there are readers willing to be challenged by them. He firmly believed that the reader's interpretation changes the book. In his story *Pierre Menard, Author of the Quixote*, Borges illustrates this perfectly. Menard writes, word for word, fragments of Cervantes' *Quixote* in the 20th century. Borges argues that, even though the text is exactly identical, Menard's Quixote is far richer and more complex because it is read from a completely different historical, philosophical and literary context.

And I think this has a lot to do with what we are living through. If two identical texts can mean different things, why would we think the value of creating software lies only in the code produced? Why would we reduce mathematics to the number of theorems proven?

Even if an AI could produce the same result as us, there would still be a whole world of interpretation around that result. What we do with it, how we understand it, why it interests us, how we relate it to other problems and what new questions it lets us ask.

I understand that a mathematician who spent their days copying and pasting inferences from one place to another might not feel this, or that a programmer who only moved CSS boxes around according to a given design might think they're done for. But I believe the problem lies in having reduced the profession to those tasks in the first place. I find it hard to understand how we confuse the automation of those tasks with the disappearance of the discipline itself. The profession, as with interpreting a book, is also about giving your own path, your own elegance, to the solution of the problem at hand. And often, even, about realizing that the problem you were asked to solve wasn't really the problem worth solving.

I'm not naive; I know we work at companies, we chase revenue and try to minimize costs. I don't think we're painting works of art. I also know that it's one thing for engineering to keep its value as a human activity and quite another for the market to keep needing the same number of engineers. I don't think there are guarantees there, nor that creativity alone secures a job.

But I genuinely believe that anything we do as engineers with a reasonably meaningful impact needs elegance, needs creativity and, above all, human direction. We inherently seek it as consumers, as creators and as part of society.

How many Coinbase clones could be *vibecoded* in a few days? How many Minecrafts inside Skyrim? We can generate infinite variations of things we already know, but that doesn't mean we are creating something interesting. As consumers, many of those things give us nothing more than a couple of minutes of junk content in short-video format. We are not necessarily adding value just by producing more.

Nor am I saying an AI can't create something beautiful or interesting. It surely can, and probably better and better. But that doesn't take away our ability to interpret, to choose what speaks to us and to build from there. The fact that a machine can produce a solution doesn't mean we've lost interest in exploring it ourselves, nor that every possible solution is equally valuable.

Finally, to all my colleagues worried about the profession: I recommend you find your own philosophy, find what speaks to you and how that can speak to others, interpret the product you're building. Don't limit yourselves to implementing features; try to understand what you're building, for whom and why. Bring something of your own to the process.

I have no doubt that this diversity of perspectives is necessary to build better products. I don't know if the market will always reward it, but I do believe it is one of the best ways we have to keep generating value, and to enjoy what we do a little more along the way.

Problems have never been solvable at today's speed. A range of possibilities is opening up in front of us that would have been unthinkable a few years ago and, even so, will and motivation seem to be hitting rock bottom.

And maybe that's the strangest part of all this. We have more tools than ever to create and yet it seems we are losing the desire to do it. As if being able to reach a result faster made us forget why we wanted to get there in the first place.

I propose we go back to playing, to falling in love with the process of creating again. To take advantage of the fact that we can now build things that once seemed impossible, ask ourselves new questions, try absurd ideas, make mistakes, find paths nobody asked us to walk.

Because if this new capacity to solve problems gives us anything, it's precisely more room to choose which ones we want to solve and how we want to solve them.

And block by block, I believe we can all build a much more beautiful landscape.`,
      },
    },
  },
  {
    id: '5',
    slug: 'fin-de-la-eternidad-asimov-viajes-tiempo',
    date: '2026-06-03',
    categories: ['literature', 'thinking'],
    cover: {
      src: drawbridge,
      credit: 'G. B. Piranesi, Carceri d’invenzione, VII (1761)',
      source: 'https://commons.wikimedia.org/wiki/File:Piranesi9c.jpg',
    },
    body: {
      es: {
        title: '¿Desde dónde se cambia el pasado?',
        excerpt: 'Lo que me inquieta de El fin de la eternidad de Asimov es el lugar al que vuelven los viajeros. Algo tiene que quedar fuera del alcance de sus propias correcciones.',
        projects: {
          'meme-garden': 'Puedo repetir la misma simulación con distinta cantidad de alimento y comparar los resultados.',
        },
        content: `*El fin de la eternidad*, de Isaac Asimov, cuenta cómo un mundo desarrolla una realidad invariable dentro de un campo temporal y, desde ese contexto, modifica las realidades variables de distintos siglos para manejar y generar cambios dentro de las sociedades.

Me parece muy interesante, y me hizo pensar en cómo los viajes en el tiempo solamente podrían ser posibles si existen realidades temporales variables: realidades de tiempo que puedan ser modificadas y que generen distintas realidades, ya sean distintas líneas, superposiciones o reemplazos/sustituciones de esas realidades.

Por lo tanto, lo más interesante de la novela es la idea de la Eternidad como un submundo con realidad variable dentro de un campo temporal: un espacio separado y resguardado que permite, como si se actuara desde afuera, modificar esas realidades variables.

La conclusión a la que esto me hace llegar es que, para que existan los viajes en el tiempo, necesariamente deben dispararse desde una realidad invariable.

Porque, si las realidades son realmente variables, el viaje en el tiempo podría pisar la realidad y generar una bifurcación de los caminos. El problema con esto es que, si eso sucede, en un tiempo infinito habría cambios infinitos (ya que dado el suficiente tiempo todas las acciones podrían suceder) y, por lo tanto, realidades infinitas pisándose a sí mismas. Eso sería un caos en el que cada instante sería solamente un momento, una ilusión de la mente, pero nunca realmente una realidad continua por sí misma. Cada futuro y pasado sería falso con infinitos presentes viviéndose eternamente, sin ningún rumbo lógico.

Entonces, la única forma en que estos viajes en el tiempo serían posibles, sin caer en una entropía máxima que evite la propia existencia, sería si se manejan desde puntos de realidad invariable, como el campo temporal que aparece en *El fin de la eternidad*. Eso evitaría que futuros viajeros del tiempo cambien una realidad actual de forma infinita, impidiendo un desarrollo fisio-temporal que coincida con "una cantidad de líneas" temporales imaginable.`,
      },
    },
  },
  {
    id: '3',
    slug: 'energy-liberator-hellenistic-digital-era',
    date: '2024-11-14',
    categories: ['technology', 'thinking'],
    cover: {
      src: aeolipile,
      credit: 'Heron’s Eolipile, The Science-History of the Universe (1910)',
      source: 'https://commons.wikimedia.org/wiki/File:Heron%27s_Eolipile.jpg',
    },
    body: {
      en: {
        title: 'Who gets to stop working when a machine starts?',
        excerpt: 'Hero of Alexandria made a sphere spin with steam. I keep coming back to the distance between making it spin and freeing someone from a day of labor.',
        projects: {
          'meme-garden': 'In Meme Garden, sharing energy is a habit agents can pick up from their neighbors.',
        },
        content: `# Energy as a Liberator: From the Hellenistic World to the Digital Era

The history of humanity is, in many ways, the story of our relationship with energy. From the earliest tools to today's complex digital networks, energy has been the driving force propelling progress. But it has also been a chain that keeps us bound to rigid social structures.

Delving into the history of the Hellenistic and pan-Hellenistic world, I found fascinating connections between ancient slavery, the socio-economic policies of the time, and our modern quest for freedom through technology. As a developer and generalist of all kinds of knowledge, I've always been intrigued by how technology and history intertwine to shape our society.

## The Power of Energy in Antiquity

In antiquity, especially in Greek and Macedonian societies, slavery was not only accepted but fundamental to economic and social functioning. Slaves were the primary source of energy; their physical strength drove agriculture, construction, and all forms of production. This allowed the elites to concentrate power and maintain the status quo.

A notable example is Cleomenes III, the Spartan ruler who attempted to reform the Spartan state. Cleomenes expropriated lands and sought to redistribute wealth to strengthen his army and consolidate his position. However, his reforms were viewed with suspicion by other city-states, who feared these changes could destabilize the established order.

## Technology Hindered and the Fear of Change

What's interesting is how the Greek (and Macedonian) elites implemented policies to curb technological progress. Despite having access to advanced knowledge, such as steam technology (think of Hero of Alexandria's aeolipile, a kind of primitive steam turbine), these innovations were never applied to automate tasks or improve large-scale production.

Why? Because automating work meant dispensing with slave labor, which could lead to discontent and possible rebellions. Maintaining control over human energy was essential to preserving the socio-economic order.

Aristotle, in his work **"Politics,"** reflected on this dilemma. He mentioned that true freedom for slaves would only be possible when instruments could operate by themselves, when automation freed humans from servile tasks. He imagined a world where "each instrument could do its work on its own, like the statues of Daedalus or the tripods of Hephaestus." This vision anticipated the idea of autonomous machines.

And he was right. It wasn't until the Industrial Revolution, centuries later, that the introduction of steam engines and mechanical technologies began to liberate large masses of workers from exhausting physical labor. There were even revolts like that of Spartacus in 71 BC, but even those uprisings aimed at the emancipation of a select group of slaves to be promoted to citizens, who in turn would have new slaves.

As a technology enthusiast, I see clear parallels between those times and ours. Energy, in its various forms, remains the core of our society. During the Industrial Revolution, coal and steam largely replaced human and animal muscular energy. This not only transformed production but also prompted profound social changes, including movements toward the abolition of slavery and improvements in labor conditions.

## The Digital Revolution and Final Reflections

Today, we are immersed in a new revolution, this time digital. Artificial intelligence and automation are radically changing how we work and live. "Machines" are no longer just physical devices but algorithms and systems that can perform complex intellectual tasks. Electrical energy, especially in sustainable and renewable forms, drives this transformation.

For example, in the manufacturing industry, repetitive tasks are being replaced, allowing workers to focus on more creative and strategic roles. In the service sector, chatbots and artificial intelligence systems are automating customer service, optimizing processes, and improving efficiency.

However, this advance also brings us challenges and reflections. Are we prepared for the social and economic implications of increasing automation? How do we ensure that this new liberation from repetitive and monotonous tasks leads to a more just society, and not to a new form of inequality? And the central question of this brief article-reflection:

> **Will the relationship between greater energy autonomy and greater human freedom remain proportional, or will there be a paradigm shift?**

Looking back at history, we see that each technological leap has required adjustments in our social and economic structures. Understanding how ancient societies managed (or avoided) innovation offers us valuable lessons. It shows us that control and access to energy — whether in the form of slave labor, steam, or electricity — has been and continues to be a determining factor in the configuration of our societies.

In my journey as a developer, I constantly find these parallels between technological evolution and historical changes. Being aware of this interconnection allows me to appreciate not only the immediate impact of technology but also its long-term implications in our ongoing quest for freedom and progress.

> **Eleutheromania: A frenzied yearning to attain freedom**

Footnote: I don’t usually post much here, but lately my studies of history alongside current technological developments have led me to reflect on the role of energy throughout history. It’s a topic that could be discussed at length for hours. If I’ve oversimplified, it’s to make it enjoyable for a quick read and to open up the conversation as much as possible, but someday I might write a deeper reflection, delving into the socioeconomic context of ancient times and the importance of slavery at that time. For those interested in delving deeper, I recommend the works of historians dedicated to antiquity like Peter Green.
 
`,
      },
      es: {
        title: 'Cuando arranca una máquina, ¿quién deja de trabajar?',
        excerpt: 'Herón de Alejandría hizo girar una esfera con vapor. Me interesa la distancia entre hacerla girar y ahorrarle a alguien una jornada de trabajo.',
        projects: {
          'meme-garden': 'En Meme Garden, compartir energía es una costumbre que los agentes pueden aprender de sus vecinos.',
        },
        content: `# La energía como liberadora: del mundo helenístico a la era digital

La historia de la humanidad es, en muchos sentidos, la historia de nuestra relación con la energía. Desde las primeras herramientas hasta las complejas redes digitales de hoy, la energía ha sido la fuerza motriz que impulsa el progreso. Pero también ha sido una cadena que nos mantiene atados a estructuras sociales rígidas.

Profundizando en la historia del mundo helenístico y panhelenístico, encontré conexiones fascinantes entre la esclavitud antigua, las políticas socioeconómicas de la época y nuestra búsqueda moderna de libertad a través de la tecnología. Como desarrollador (y generalista), siempre me intrigó cómo la tecnología y la historia se entrelazan para dar forma a nuestra sociedad.

## El poder de la energía en la antigüedad

En la antigüedad, especialmente en las sociedades griegas y macedonias, la esclavitud no solo era aceptada sino fundamental para el funcionamiento económico y social. Los esclavos eran la fuente principal de energía; su fuerza física impulsaba la agricultura, la construcción y todas las formas de producción. Esto permitía a las élites concentrar el poder y mantener el statu quo.

Un ejemplo notable es Cleómenes III, el gobernante espartano que intentó reformar el estado espartano. Cleómenes expropió tierras y buscó redistribuir la riqueza para fortalecer su ejército y consolidar su posición. Sin embargo, sus reformas fueron vistas con recelo por otras ciudades-estado, que temían que estos cambios pudieran desestabilizar el orden establecido.

## La tecnología obstaculizada y el miedo al cambio

Lo que resulta interesante es cómo las élites griegas (y macedonias) implementaron políticas para frenar el progreso tecnológico. A pesar de tener acceso a conocimientos avanzados, como la tecnología del vapor (piensen en el eolípila de Herón de Alejandría, una especie de turbina de vapor primitiva), estas innovaciones nunca se aplicaron para automatizar tareas o mejorar la producción a gran escala.

¿Por qué? Porque automatizar el trabajo significaba prescindir de la mano de obra esclava, lo que podría llevar al descontento y posibles rebeliones. Mantener el control sobre la energía humana era esencial para preservar el orden socioeconómico.

Aristóteles, en su obra **"La Política"**, reflexionó sobre este dilema. Mencionó que la verdadera libertad para los esclavos solo sería posible cuando los instrumentos pudieran operar por sí mismos, cuando la automatización liberara a los humanos de las tareas serviles. Imaginó un mundo donde "cada instrumento pudiera hacer su trabajo por sí solo, como las estatuas de Dédalo o los trípodes de Hefesto." Esta visión anticipó la idea de las máquinas autónomas.

Y tenía razón. No fue hasta la Revolución Industrial, siglos después, que la introducción de motores de vapor y tecnologías mecánicas comenzó a liberar a grandes masas de trabajadores del agotador trabajo físico. Incluso hubo revueltas como la de Espartaco en el 71 a.C., pero incluso esos levantamientos apuntaban a la emancipación de un grupo selecto de esclavos para ser promovidos a ciudadanos, que a su vez tendrían nuevos esclavos.

Como entusiasta de la tecnología, veo paralelos claros entre aquellos tiempos y los nuestros. La energía, en sus diversas formas, sigue siendo el núcleo de nuestra sociedad. Durante la Revolución Industrial, el carbón y el vapor reemplazaron en gran medida la energía muscular humana y animal. Esto no solo transformó la producción sino que también provocó cambios sociales profundos, incluyendo movimientos hacia la abolición de la esclavitud y mejoras en las condiciones laborales.

## La revolución digital y reflexiones finales

Hoy, estamos inmersos en una nueva revolución, esta vez digital. La inteligencia artificial y la automatización están cambiando radicalmente cómo trabajamos y vivimos. Las "máquinas" ya no son solo dispositivos físicos sino algoritmos y sistemas que pueden realizar tareas intelectuales complejas. La energía eléctrica, especialmente en formas sostenibles y renovables, impulsa esta transformación.

Por ejemplo, en la industria manufacturera, se están reemplazando tareas repetitivas, permitiendo a los trabajadores enfocarse en roles más creativos y estratégicos. En el sector servicios, los chatbots y sistemas de inteligencia artificial están automatizando el servicio al cliente, optimizando procesos y mejorando la eficiencia.

Sin embargo, este avance también nos trae desafíos y reflexiones. ¿Estamos preparados para las implicaciones sociales y económicas de la creciente automatización? ¿Cómo aseguramos que esta nueva liberación de tareas repetitivas y monótonas lleve a una sociedad más justa, y no a una nueva forma de desigualdad? Y la pregunta central de esta breve reflexión-artículo:

> **¿Se mantendrá proporcional la relación entre mayor autonomía energética y mayor libertad humana, o habrá un cambio de paradigma?**

Mirando hacia atrás en la historia, vemos que cada salto tecnológico ha requerido ajustes en nuestras estructuras sociales y económicas. Entender cómo las sociedades antiguas manejaron (o evitaron) la innovación nos ofrece lecciones valiosas. Nos muestra que el control y acceso a la energía —ya sea en forma de trabajo esclavo, vapor o electricidad— ha sido y sigue siendo un factor determinante en la configuración de nuestras sociedades.

En mi trayectoria como desarrollador, encuentro constantemente estos paralelos entre la evolución tecnológica y los cambios históricos. Ser consciente de esta interconexión me permite apreciar no solo el impacto inmediato de la tecnología sino también sus implicaciones a largo plazo en nuestra búsqueda continua de libertad y progreso.

> **Eleuteromanía: Un anhelo frenético de alcanzar la libertad**
 

No suelo publicar mucho por aca, pero últimamente mis estudios de historia en paralelo con los avances tecnológicos actuales me llevaron a reflexionar sobre el rol de la energía a lo largo de la historia. Es un tema del cual se puede hablar largo y tendido por horas. Si peco de simplificación, es para hacerlo ameno para una lectura rápida y para abrir la conversación lo más que se pueda, pero que algún día tal vez haré una reflexión más profunda, entrando en detalle en el contexto socioeconómico de la realidad antigua y la importancia de la esclavitud en ese momento. Para quien le interese profundizar, recomiendo leer bibliografía de historiadores dedicados a la antigüedad, como Peter Green.
`,
      },
    },
  },
  {
    id: '2',
    slug: 'gods-ai-dan-simmons-hyperion',
    date: '2024-06-06',
    categories: ['literature', 'technology', 'thinking'],
    cover: {
      src: keats,
      credit: 'John Keats, Joseph Severn / W. B. Scott (1878)',
      source: 'https://commons.wikimedia.org/wiki/File:Portrait_of_John_Keats_drawn_by_Joseph_Severn_and_etched_by_W._B._Scott.jpg',
    },
    body: {
      en: {
        title: 'Why does Hyperion need a poet?',
        excerpt: 'I don’t think we’ve stopped making gods. We’ve started calling them institutions, money and technology. Dan Simmons puts John Keats up against one of them.',
        projects: {
          pietro: 'Pietro is a digital pet with a voice and a single eye on an e-paper screen.',
        },
        content: `# Gods and AI in Dan Simmons' Hyperion: The Battle Between Technology and Human Will

Dan Simmons begins narrating "Hyperion" in its first part (although it is a lie that there are two books; it must be a division for editorial reasons that should not have existed), how several members of a pilgrimage were guided to it, and what brought them to that moment and that path.

The theme of the fight against AI and the consequences of relying on advanced technology are central to the plot, exploring ethical and existential questions about artificial intelligence and its impact on humanity.

## The False God and The True Divinity

It's interesting to see how Simmons slowly develops the idea that the Shrike, the being the pilgrims want to meet, is an almighty deity that plays the role of "God." This mythical being is feared and revered by all, and the pilgrimage aims to unravel its mysteries and possibly influence its decisions. However, Simmons completely breaks that idea in the second part, showing that the true god is actually the artist John Keats, or more specifically, a cybrid that possesses the poet's personality. But the interesting part is how he develops the idea of a mythological deity (the Shrike) only to break it down in 2 chapters, showing how easy it is to create false gods for humans.

The Shrike, then, is merely a manifestation of the god of AI, of technocracy, trying to stop this other god that is the human will, represented by Keats's art and creativity. All roads lead to Rome, and the cybrid with Keats's personality has a special role. The AI didn't want the cybrid to go to Hyperion to visit the Shrike; it wanted to see him die in Rome, where his original personality actually died.

As one of the AI's superpowers says in a part of the book, John Keats was a danger to the AI's superintelligence (the Shrike), which fights against another superintelligence, another god that humanity UNCONSCIOUSLY GENERATED (John Keats). This divinity is timeless, and it is implied that it may not even know it is a divinity.

## The Human Will vs. AI

What Simmons wants to convey here, representing this human will in Keats, is that AI superintelligence can generate its own god, a timeless monster capable of manipulating time and space, living in multiple dimensions and breaking all barriers. But what it cannot do is control the human will. As Simmons illustrates when the poet Martin Silenus, amidst cries of pain, screams, and suffering, manages to compose and recite poetry, using that pain to express it and overcome any barriers our intelligence may have.

Despite his cybrid nature, Keats embodies the pinnacle of human artistic and creative spirit, representing the human will that stands against the deterministic and potentially oppressive rule of AI.

In a world where AI will control everything (in Hyperion the AI even controls the doors between worlds, the ships, everything), Keats's role in the narrative highlights the inherent conflict between human creativity and the cold logic of AI. His ability to dream, to foresee human events, and to create profound art, underscores the unique aspects of humanity that AI cannot control.

## Prophetic Dreams and Connectivity

John Keats can see the events of humanity in his dreams. Is this a foreshadowing of his identity? If the human will generated this divinity being, is it connected to humanity as a whole?

I have no doubt about Simmons' teaching on this topic, and I think his opinion in the current world would be valuable in the accelerationist context we live in. OpenAI and other BigTechs compete for the holy grail of AGI. Security committees are formed at state and private levels, and the involved world wonders if we are making a mistake or not. The only sure thing is that we are crossing the Rubicon. 

## Modern Relevance

In my opinion, there is no doubt about the danger: the creation of false gods is a reality and a constant in humanity. Popular opinion is wrong when it mentions that the world is losing its theological character. It's quite the opposite, only that the gods stop being mythological figures to become institutions, technologies, money. Therefore, the question is not whether the Shrike will arise; the question is: Will art and the "human spirit" be up to these false gods?

"Hyperion" serves as a powerful meditation on the potential and limitations of AI, in adversity with the boundless creativity and resilience of the human spirit. Through the character of John Keats, Simmons explores the notion that while AI might become incredibly powerful, they will have to fight with the unique aspects of humanity symbolized by art and will.

## Timelessness in Literature

Did you notice that the first book is inspired by "The Canterbury Tales" from 1400, references a distant future from the time of its publication (1989) too, and also contains multiple references to the work of John Keats, who died in 1821? We could say that Simmons, intentionally or not, created a timeless work that connects philosophies and issues from different eras of humanity, coinciding with the main characteristic of the gods he develops in the novel, their timelessness.

The novel also explores other fascinating threads, such as the Consul's story and his dilemma about humanity and loyalties, questioning whom he is loyal to and why.

As we navigate our own accelerating technological landscape, "Hyperion" remains a prescient and thought-provoking exploration of the eternal struggle between human creativity and the technological forces we create but may not be able to control.`,
      },
    },
  },
  {
    id: '1',
    slug: 'alma-libros-carlos-ruiz-zafon',
    date: '2024-06-05',
    categories: ['literature'],
    cover: {
      src: bookworm,
      credit: 'Carl Spitzweg, Der Bücherwurm',
      source: 'https://commons.wikimedia.org/wiki/File:Carl_Spitzweg_-_%22The_Bookworm%22.jpg',
    },
    body: {
      es: {
        title: '¿Quién cuida un libro cuando ya nadie lo lee?',
        excerpt: 'En La sombra del viento, Daniel sale del Cementerio de los Libros Olvidados con un libro a su cargo. Me gusta esa inversión de Zafón: el lector también le debe algo al libro.',
        content: `Carlos Ruiz Zafón, uno de los autores más emblemáticos de la literatura contemporánea, supo capturar la esencia mística y el poder transformador de los libros en su obra maestra, *La Sombra del Viento*. En este libro, Zafón no solo nos relata una fascinante historia, sino que también nos sumerge en un universo donde los libros tienen alma, evocando la idea de que cada libro es un ser vivo con una historia única que contar y un poder incalculable para influir en nuestras vidas.

Zafón nos transporta a la Barcelona de posguerra, donde Daniel Sempere, el joven protagonista, descubre un libro olvidado en el Cementerio de los Libros Olvidados. Este hallazgo no solo cambia su vida, sino que también nos invita a reflexionar sobre la inmortalidad de la literatura y su capacidad para trascender el tiempo y las circunstancias. La obra de Zafón nos recuerda que los libros son más que simples objetos; son portales a otros mundos, a otras épocas, y a otras vidas.

El alma de los libros, según Zafón, reside en su capacidad para capturar y preservar las emociones, los sueños y las esperanzas de quienes los escriben y los leen. En *La Sombra del Viento*, cada libro en el Cementerio de los Libros Olvidados guarda una parte del alma de su autor, esperando a ser descubierto y comprendido por alguien que le devuelva la vida al leerlo. Esta metáfora potente subraya la relación íntima y casi mágica que se establece entre el lector y el libro, una conexión que puede moldear pensamientos, despertar emociones dormidas y, en última instancia, cambiar el curso de una vida.

Zafón también nos hace reflexionar sobre el papel del lector como guardián de los libros. En su obra, los libros olvidados están en espera de alguien que los rescate del olvido, recordándonos que cada lector tiene la responsabilidad de preservar y transmitir el conocimiento y las historias que encuentran en las páginas de un libro. Este acto de lectura y conservación se convierte en un homenaje a la inmortalidad de la literatura y a su poder para perdurar a través de los siglos.

En definitiva, Carlos Ruiz Zafón nos muestra que el alma de los libros no solo reside en las historias que contienen, sino también en el impacto que tienen en nuestras vidas y en la forma en que nos conectan con otras almas, tanto de autores como de lectores. Su obra nos invita a valorar y proteger este tesoro inmaterial, recordándonos que cada libro es una chispa de humanidad y una puerta a la eternidad.`,
      },
    },
  },
]

export const byDate = (a: Post, b: Post) =>
  new Date(b.date).getTime() - new Date(a.date).getTime()

/** Newest first. */
export const sortedPosts = [...posts].sort(byDate)

export const getPostBySlug = (slug: string) => posts.find(p => p.slug === slug)

export const categories = Array.from(
  new Set(sortedPosts.flatMap(p => p.categories))
).sort()

/**
 * The post as the reader should see it: their language if it exists, otherwise
 * the language it was written in. `lang` is what they actually get.
 */
export function localize(post: Post, lang: Lang): PostBody & { lang: Lang } {
  const available = (LANGS.find(l => l === lang && post.body[l]) ??
    LANGS.find(l => post.body[l])) as Lang
  return { ...post.body[available]!, lang: available }
}
