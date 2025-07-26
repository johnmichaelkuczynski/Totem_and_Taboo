export interface BookSection {
  id: string;
  title: string;
  content: string;
}

export interface BookContent {
  title: string;
  author: string;
  sections: BookSection[];
}

export const bookContent: BookContent = {
  title: "Totem and Taboo",
  author: "Sigmund Freud",
  sections: [
    {
      id: "section-1",
      title: "Chapter I: The Horror of Incest",
      content: `I. THE HORROR OF INCEST

The prehistoric stages in the development of human culture have become for us in recent years a subject of extraordinary interest. We have gained an insight into the development of human institutions and also in particular into the sexual life of mankind in these early stages, although the investigation is still incomplete. I propose in this work to place together the results of ethnological investigation of the behaviour of present-day primitive races with the results of the researches of psychoanalysis into the unconscious life of the individual, in the expectation that such a combination will bring us to a better understanding of the original psychological motives of mankind and thereby to an elucidation of the beginnings of human religion, morality, society, and art.

It is well known that savages have an unusually strong horror of incest and that they take the most elaborate precautions against incestuous sexual relations. All the more remarkable, therefore, is the fact that these same savages consider their usual sexual relations between persons who are blood relations, but not in the direct line of descent, as not only permissible but actually prescribed. The closer the blood relationship which exists between the parties contemplating matrimony, the greater becomes the horror of the union; and this horror assumes the character of a religious dread.

What interests us particularly in these prohibitions is the fact that they may exist between persons who are not blood relatives in our sense. In most of these systems, which reach far beyond direct consanguinity, between persons, for instance, who bear the same name, or who, through some ceremonial act, have become "blood-brothers," or have in common certain ceremonial obligations.

But the strangeness becomes even greater when we consider that these same peoples among whom such stringent incest prohibitions are in force, are characterized by the custom of group marriage, according to which a certain number of men are in common conjugal relations with a certain number of women. Group marriage is in decided contradiction to the individual jealousy which one would expect to find at the root of the incest prohibition.

Further investigation teaches us that these incest prohibitions are "totemic"; that is to say, they are bound up with the social institutions known as totemism. We shall later discuss the psychology of totemism in detail. For the present it suffices to state that the totem is, as a rule, an animal, and, more rarely, a plant or natural force (rain, water), which stands in a special relation to the whole clan. The totem is, first, the ancestral spirit of the clan; second, its guardian spirit and helper, which sends oracles and, though otherwise dangerous, knows and spares the members of its own clan. In return, the clansmen are under a sacred obligation not to kill or destroy their totem, to avoid eating its flesh or, where it is not an animal, making use of it in other ways. The violation of these prohibitions is punished automatically by severe sickness or death.

Individual members of a clan characterize themselves by the totem name and commonly believe themselves to be actually descended from the totem. From this belief there follows logically the rule that members of the same totem may not have sexual relations with each other; that is to say, they cannot marry each other. This prohibition is the exogamy which is connected with totemism.

The violation of the prohibition is visited with the most energetic punishment by the whole clan, as if it were a matter of averting a danger which threatened the whole community, or a guilt which burdened it. In one Australian tribe it is the rule to kill immediately both culprits; in other tribes the chastisement is left to the injured totem itself. According to the belief of the Dieri, illicit sexual intercourse with a person of the same totem has the automatic result that the hair and nails of the guilty person begin to turn grey, that he wastes away and dies.

The totem character is inheritable; it is inherited according to the maternal line (since matriarchy was probably universal in these early epochs), more rarely according to the paternal line. It is quite possible that originally inheritance was always from the mother. The totem relation is not terminated by marriage; it lasts throughout life and beyond it.

It is easy to see that exogamy which is connected with the totem effects something more and something different from the prevention of incest with the mother and sisters. Totem exogamy prohibits sexual intercourse between all the male and female members of the same clan, treating all these people, regardless of their actual blood relationship, as though they were blood brothers and sisters. Thus the totem exogamy goes far beyond incest prohibition based on blood relationship, though on the other hand its practical results partly correspond with the latter. Either it is a substitute for the real incest prohibition, which under the conditions of group marriage was inadequate, or it grew out of other motives and only later acquired an incest-prohibiting effect.

The current view of the matter is that exogamy connected with totemism is a means of preventing group incest, and therefore represents, biologically and psychologically, an advance beyond group marriage. But it must be admitted that to prohibit sexual relations within the totem as a preventive of group incest seems to be a very inadequate means, since so many other sexual prohibitions would be necessary to accomplish this end. Moreover, we have no historical evidence that group marriage formed the starting-point from which the development proceeded.

The most probable view seems to be that the totem prohibitions represent the oldest and most primitive form of the incest prohibition, and that the correspondence of such totemic restrictions with the actual incest prohibition is a secondary phenomenon, brought about by the later influence of family conditions upon totemic institutions.`
    },
    {
      id: "section-2", 
      title: "Chapter II: Taboo and Emotional Ambivalence",
      content: `II. TABOO AND EMOTIONAL AMBIVALENCE

The nature of taboo has become clearer to us through the study made by psychoanalysis of the obsessive fears of neurotics. Neurotic prohibitions are extraordinarily detailed and trivial, and just like taboo restrictions they are distinguished by strange displacements and a contagiousness which spreads from the forbidden object to everything that has come into contact with it. Neurotic patients are not able to tell why they maintain their prohibitions, or if they do so, they adduce reasons which are obviously inadequate. But psychoanalytic investigation shows that these obsessive prohibitions are the product of emotional ambivalence. The patients want to do the very thing which they prohibit themselves, and the prohibition is a reaction against this unconscious contrary impulse; it is a compromise-formation between the opposing psychic forces.

This emotional ambivalence is brought about by the same psychological mechanism in both taboo and neurotic prohibition. In both cases we have an original pleasurable impulse and its suppression through the development of a prohibition; in both cases the prohibition is maintained against constant internal opposition. The difference lies in the fact that in neurosis the suppressed impulse is completely unconscious, while in taboo the reason for the prohibition is only partly hidden from consciousness.

The meaning of taboo branches into two opposite directions. On the one hand it means to us sacred, consecrated; on the other hand it means uncanny, dangerous, forbidden, and unclean. The opposite meaning of this Polynesian word is expressed in Latin by sacer, which means both sacred and accursed. That taboo restrictions are different from mere conventional prohibitions is shown by the fact that they do not emanate from any human lawgiver, but are considered effective in themselves and are sacred. He who violates them draws upon himself an automatic punishment.

We are impressed above all by the remarkable fact that taboo restrictions are, as we said, like neurotic symptoms, the result of ambivalent impulses. A closer examination of taboo prohibitions reveals the remarkable fact that these restrictions do not by any means always concern themselves with inherently dangerous objects or actions. A great number of taboos seem to have been created merely in order to divert unconscious impulses from their original objects to substitute objects which are harmless in themselves.

The conception of the soul among primitive peoples shows us this same ambivalence. The soul is regarded on the one hand as the most sacred possession of the individual; on the other hand contact with souls, especially the souls of the dead, is considered most dangerous and is surrounded by the most complicated taboo arrangements. The souls of the dead are, according to primitive belief, hostile toward the living, and try to injure them and carry them away; the defensive measures taken against the dead form a considerable part of the taboo system of primitive peoples.

The taboo attached to rulers illustrates in a particularly clear manner the ambivalent character of the institution. The ruler is both more highly revered and more strongly tabooed than any ordinary person. He is sacred in both senses of the word. This sanctity of rulers has two sides: it protects the ruler against harm, but it also protects others against the dangerous magic that radiates from his sacred person. The life of the tabooed person is regulated in detail by taboo prohibitions. Every act of his daily life is prescribed for him by inexorable rules of ceremony and etiquette. These complicated observances oppress the ruler and make his life a burden to him.

The taboo attached to the dead among most primitive peoples is particularly instructive for our understanding of taboo in general. The dead person, immediately after death, becomes the object of extensive taboo regulations, which increase in severity with his social position and are most elaborate in the case of rulers and chiefs. The body must not be touched; the name of the deceased must not be mentioned; in many cases his dwelling and his possessions must be destroyed or abandoned; often the surviving relatives subject themselves to restrictions which constitute a kind of mourning ceremony, but which differ entirely from our conception of mourning.

These taboo observances connected with the dead are explicable when we realize that primitive man believes the dead person to be charged with hostile impulses against the survivors, especially against his nearest relatives. The dead man is envious of the living and wants to take them with him; he longs for the society which he has lost. Only gradually, as the recollection of the dead person fades, does the hostility abate and the taboo restrictions become less stringent.

The mourning of primitive peoples is therefore not an expression of grief and pain such as we understand it, but rather a defense against the soul of the dead person, who has become an enemy. This defensive character of primitive mourning customs explains their temporary nature; after a certain time, when the danger from the soul is supposed to have passed, the mourning restrictions are removed and ordinary life is resumed.

The fact that the taboo connected with the dead is not based merely on fear of the dead, but expresses also the survivor's unconscious hostility against the deceased, becomes evident from a study of the taboo arrangements among those primitive peoples who practice the custom of blood revenge. Where blood revenge is the rule, the murderer also becomes subject to taboo restrictions. This shows clearly that the taboo is not simply a protective measure against the dangers emanating from the dead, but that it also has the significance of averting the guilt and hostility of the survivors.

Taboo observances seem to serve the purpose of removing temptation and preventing wrongdoing where wrongdoing consists in yielding to an unconscious impulse. They are prohibitions of acting and thinking, and as such they reveal to us the existence of conflicting impulses. Taboo is the oldest unwritten code of humanity; older than gods or religions, it goes back to a period beyond our imagination and has preserved its validity down to our own times.

Modern neurotic ceremonials and obsessive acts serve the same psychological function as primitive taboos. They are compromise formations between repressed impulses and the forces that oppose them. The obsessive act itself represents the repressed impulse in a disguised form, while the prohibition represents the opposing force. The ceremonial is therefore a miniature satisfaction of the repressed impulse combined with a self-imposed punishment for this forbidden satisfaction.

This comparison between taboo and neurotic symptoms helps us to understand both phenomena. The psychological mechanism is the same in both cases: an original impulse and its prohibition create a state of emotional ambivalence, which finds expression in compromise formations that partially satisfy both the impulse and its opposing force.`
    },
    {
      id: "section-3",
      title: "Chapter III: Animism, Magic and the Omnipotence of Thoughts",
      content: `III. ANIMISM, MAGIC AND THE OMNIPOTENCE OF THOUGHTS

Animism is a system of thought; it gives not only the explanation of a single phenomenon, but makes it possible to comprehend the totality of the world from one point of view. Mankind, if we may trust the testimony of anthropology, has developed three such systems of thought, three great world-pictures: animistic (mythological), religious, and scientific. Of these, animism, the first created, is perhaps the most consistent and the most exhaustive, one which explains the nature of the world in its entirety. This first human world-conception is a psychological theory. It would be beyond the scope of this work to demonstrate that much of it is still preserved in modern life, either as the foundation of our speech, our beliefs, and our philosophies, or as superstition.

The creation of the first world-picture was the intellectual achievement of primitive man, and the driving motive which urged him to this effort was the same practical need which impels us today: the need to understand and control the world. But the primitive technique for accomplishing this was different from ours. We try to form a correct picture of the outer world and then test this picture by action directed upon the external world. Primitive man reversed this process; he formed his picture of the world by introspection and then projected his mental processes into the outer world.

To primitive man the world appeared to be peopled with spiritual beings like himself. Every object was alive and endowed with a soul similar to his own. The souls of men and things were thought to be able to leave their corporeal dwellings and move about independently. Illness and death were explained as the temporary or permanent departure of the soul from the body. Dreams were evidence of the wanderings of the soul during sleep.

Since the soul was considered to be only a reduplication of the body, made of finer material and endowed with the power of making itself invisible, the animistic system naturally included the belief in the survival of the soul after the death of the body. The souls of the dead were thought to continue their existence much as they had lived in the body, except that they possessed certain powers which the living lacked, especially the power of influencing the affairs of the living.

Magic was intimately connected with animism. If the world was peopled with souls, and if these souls were independent agents capable of influencing external events, then it was natural that man should try to control these spiritual forces for his own benefit. Magic was the technique by which primitive man attempted to compel the spiritual powers to serve his needs.

There are two main types of magic: imitative magic and contagious magic. Imitative magic is based on the assumption that things which resemble each other are identical in their essential nature, so that whatever is done to an image will also happen to the original. If you want to injure your enemy, you make an image of him and do to the image whatever injury you wish to inflict upon him.

Contagious magic is based on the assumption that things which have once been in contact continue to influence each other even after the contact has been broken. A person can be magically influenced through anything that has been part of his body (hair, nails, spittle) or has been in contact with his body (clothing, footprints). This type of magic explains the widespread custom of carefully disposing of waste products of the body and of treasuring personal belongings of deceased relatives.

Both types of magic rest upon what may be called the omnipotence of thoughts. Primitive man believes that his thoughts have power to influence external events directly. He has not yet learned to distinguish clearly between subjective and objective, between what happens in his mind and what happens in the outer world. When he wishes for something intensely, he believes that this psychic act has objective reality and can bring about the desired result in the external world.

This omnipotence of thoughts is also characteristic of our own unconscious mental processes and can be observed in its pure form in the mental life of children and neurotics. The child lives in a world where wishes are omnipotent; he has not yet learned that external reality is independent of his desires. Similarly, the neurotic often behaves as if he believed that his thoughts could directly influence events in the outer world.

Magic may be looked upon as the original technique by which man sought to control nature. Religion arose when man began to realize that his magic was ineffective, and he conceived of spiritual powers greater than himself whom he sought to propitiate rather than coerce. Science represents the final stage in man's attempt to understand and control his environment through the correct observation of external reality.

These three stages correspond roughly to stages in the development of human thought: the stage of the omnipotence of thoughts (magic), the stage of the omnipotence of the gods (religion), and the stage of the omnipotence of natural laws (science). Each stage represents an advance in the recognition of objective reality, though elements of earlier stages persist in later ones.

The animistic stage, with its belief in the omnipotence of thoughts, corresponds to the narcissistic stage in individual development when the child feels that his thoughts and wishes can directly control the world around him. The religious stage corresponds to the stage when the child learns to recognize the superior power of his parents and seeks to win their favor. The scientific stage corresponds to the stage of maturity when the individual has learned to deal realistically with objective facts.

This psychological interpretation of the evolution of human thought helps us to understand not only the development of culture, but also the persistence of animistic and magical thinking in modern man. In our unconscious mental life we are still animistic; we still react emotionally as if our thoughts had magical power, and we still project our mental processes into the external world. Dreams, superstitions, and many of our social customs preserve traces of the animistic world-picture of our ancestors.

The investigation of taboo has shown us that the psychological forces with which we are dealing in primitive culture are still active in our own minds. The same emotional ambivalence that creates taboo restrictions in savage society operates in the production of neurotic symptoms in civilized man. The study of primitive mentality thus throws light upon the functioning of our own unconscious mental processes, while the knowledge gained through psychoanalysis helps us to understand the psychology of our primitive ancestors.`
    },
    {
      id: "section-4",
      title: "Chapter IV: The Return of Totemism in Childhood", 
      content: `IV. THE RETURN OF TOTEMISM IN CHILDHOOD

In the preceding chapters we have attempted to understand primitive man's attitude toward the external world through a study of taboo and animism. We found that primitive thought is characterized by animistic conceptions, magical practices, and a belief in the omnipotence of thoughts. We discovered that these same psychological mechanisms operate in the unconscious mental life of modern man and are particularly evident in neurotic symptoms and in the mental life of children.

We shall now turn our attention to another characteristic institution of primitive culture: totemism. This investigation will lead us to an understanding of the psychological forces that shaped the earliest forms of human religion and society, and will show us how these same forces continue to operate in the mental development of the individual child.

Totemism is the oldest form of religion that we know. It is characterized by the belief in a kinship between a group of people and a species of natural objects, usually animals, but sometimes plants or inanimate objects. The totem species is regarded as the ancestor and protecting spirit of the clan, and the members of the clan are forbidden to kill or eat their totem animal except on certain ceremonial occasions.

The essential features of totemism are: first, the division of the tribe into clans, each associated with a particular totem species; second, the rule of exogamy, which forbids marriage within the same totem clan; third, the belief in descent from the totem ancestor; and fourth, the ritual observances connected with the totem, including usually a prohibition against killing or eating the totem animal, and occasionally ceremonial consumption of it.

These institutions of totemism present us with a remarkable parallel to certain phenomena observed in the mental development of children. The connection is not immediately obvious, but careful analysis reveals striking similarities between totemic beliefs and practices and the fantasies and behavior patterns characteristic of a certain stage in child development.

Every student of child psychology knows that between the ages of two and five, children commonly develop intense emotional relationships with animals. These animal attachments often show a peculiar ambivalent character: the child both loves and fears the animal, wants to possess it and yet is afraid of being harmed by it. The child identifies himself with the animal, imitates its movements and sounds, and often insists that he is the animal or that the animal is his brother or sister.

A particularly instructive example of this phenomenon is provided by the case of little Hans, a five-year-old boy whose phobia of horses was analyzed by his father under the guidance of Freud. Little Hans developed an intense fear of horses, particularly of being bitten by a horse, but at the same time he showed a fascinating preoccupation with horses and spent much of his time playing horse games and making horse sounds.

Analysis revealed that the horse represented the boy's father in his unconscious mind. Hans both loved and feared his father, wanted to be like him and yet was afraid of being punished by him. The horse phobia was a disguised expression of the boy's Oedipal conflict: his love for his mother and his jealous fear of his father's superior power.

The psychological mechanism underlying Hans's horse phobia is strikingly similar to the mechanism underlying totemic beliefs and practices. In both cases we find an animal that is both revered and feared, loved and tabooed. In both cases the animal serves as a substitute for a human being, particularly a parent figure. In both cases there is a prohibition against harming the animal, combined with occasional ceremonial acts in which the prohibition is violated.

The totem animal, like the phobic animal in Hans's case, represents the father in the unconscious mind of primitive man. The ambivalent attitude toward the totem—the reverence combined with fear, the prohibition against killing combined with ceremonial sacrifice—reflects the same emotional ambivalence toward the father that we observe in the Oedipal phase of child development.

This interpretation is confirmed by the fact that totemic ceremonies often involve the dramatic representation of the killing and eating of the totem animal. In these ceremonies, the participants act out the fantasy of destroying the father figure, but they also express remorse and guilt for this imaginary crime. The ceremonial consumption of the totem animal represents a symbolic identification with the father through incorporation.

The rule of exogamy associated with totemism also finds its parallel in child development. The Oedipal child must renounce his incestuous wishes for the parent of the opposite sex and seek love objects outside the family. Similarly, the totemic prohibition against marriage within the clan forces the individual to seek a mate outside his totemic group, thus preventing incest within the symbolic family represented by the clan.

The belief in descent from the totem animal corresponds to the child's fantasy of having been born from an animal or of being an animal himself. These fantasies reflect the child's attempt to understand the mystery of birth and to establish a non-human origin for himself that would free him from dependence on his human parents.

The study of totemism thus reveals that the institutions of primitive religion and society are rooted in the same psychological conflicts that characterize the Oedipal phase of individual development. The totemic system represents a collective solution to the universal human conflict between love and hate for the father, between the desire for independence and the need for protection.

This psychological interpretation of totemism helps us to understand why totemic institutions have been so widespread and persistent in human culture. They represent a fundamental pattern of human emotional development, a pattern that repeats itself in the life of every individual child. The totemic system provides a cultural framework within which the individual can work through his Oedipal conflicts in a socially acceptable manner.

Moreover, the persistence of totemic elements in modern religion and culture becomes understandable when we realize that they correspond to psychological needs that are universal and permanent. The father-god of monotheistic religions, the animal symbols of various cults and societies, the taboos and rituals that surround authority figures in modern society—all these phenomena can be traced back to the same psychological sources that gave rise to the totemic systems of primitive man.

The return of totemism in childhood thus provides us with a key to understanding both the psychological foundations of human culture and the continuity between primitive and modern mentality. The child recapitulates in his individual development the psychological evolution of the human race, and the study of child psychology illuminates the deepest sources of human religion, morality, and social organization.`
    },
    {
      id: "section-5",
      title: "Chapter V: The Totem Meal and the Origins of Religion",
      content: `V. THE TOTEM MEAL AND THE ORIGINS OF RELIGION

In our investigation of totemism we have discovered remarkable similarities between totemic institutions and the phenomena of child psychology, particularly the animal phobias and Oedipal conflicts characteristic of early childhood. We have seen that the totem animal represents the father in the unconscious mind of primitive man, and that the ambivalent attitude toward the totem reflects the same emotional conflicts that characterize the child's relationship to his father.

This psychological interpretation of totemism leads us to a startling hypothesis about the origins of human religion and civilization. If the totem animal is indeed a father-substitute, and if the totemic ceremonies involve the symbolic killing and eating of this father-figure, then perhaps these ceremonies preserve the memory of an actual historical event: the killing and eating of the primal father by his sons.

This hypothesis gains support from the anthropological researches of Robertson Smith, who showed that the central act of ancient religion was the sacrificial meal in which the worshippers consumed the flesh of their god. Smith demonstrated that this practice was not a late development in religious ritual, but rather the original form from which all other religious ceremonies evolved.

According to Smith's reconstruction, the earliest form of sacrifice was the killing and eating of the clan's totem animal in a solemn ceremony participated in by all members of the group. This totem meal was both a crime and a sacrament: a crime because the totem animal was sacred and its killing was normally forbidden; a sacrament because through eating the flesh of the totem, the clan members renewed their kinship with their ancestral god and with each other.

The psychological significance of this ceremony becomes clear when we recognize that the totem animal represents the father. The totem meal was a repetition and commemoration of a primordial crime: the killing and eating of the primal father by his rebellious sons. This interpretation is supported by the emotional characteristics of the ceremony: the solemnity and guilt that accompanied the killing, the mourning for the slain animal, followed by rejoicing and festival.

To understand the historical event that the totem meal commemorates, we must turn to Darwin's hypothesis about the earliest form of human society. Darwin suggested that primitive man lived in small hordes, each dominated by a powerful male who monopolized all the females and drove away or killed his growing sons. This primal father was the absolute ruler of his horde, feared and envied by all the younger males.

But one day, Darwin speculated, the expelled brothers joined forces and killed their father. They devoured his body, thus satisfying their hatred and their desire to identify with his strength. But their triumph was short-lived. After their deed was accomplished, the suppressed tender feelings for their father asserted themselves in the form of remorse and guilt.

The dead father became more powerful than the living father had ever been. The brothers had killed him because they hated him, but they had also loved him and wanted to be like him. In their guilt and remorse, they revoked their deed by prohibiting the killing of the father-substitute, the totem animal. They also renounced the prize for which they had killed their father by establishing the rule of exogamy, which prevented them from possessing the liberated women.

Thus the two fundamental taboos of totemism—the prohibition against killing the totem animal and the prohibition against incest within the clan—arose from the guilt feelings of the parricides. These taboos were the first moral restrictions, the beginning of law, religion, and civilization.

The totem meal preserved the memory of this primordial crime and its psychological consequences. In the ceremonial killing and eating of the totem animal, each generation of sons repeated symbolically the deed of their ancestors. They satisfied their hostile impulses against the father-figure, but they also expressed their guilt and their tender feelings for him.

This interpretation explains the fundamental ambivalence that characterizes all religious phenomena. Religion is simultaneously an expression of rebellion against divine authority and an attempt to propitiate that authority. The believer both fears and loves his god, wants to destroy him and to be united with him. This ambivalence reflects the original emotional conflict of the parricides: their love and hate for the father they had killed.

The hypothesis of the primal crime also explains the universal sense of guilt that psychoanalysis has discovered in the unconscious minds of neurotics. This guilt is not merely the result of individual psychological conflicts, but the inheritance of a racial memory. Every human being carries within his unconscious the burden of the primordial parricide, and this inherited guilt is the psychological foundation of human morality and religion.

The development of religion from totemism follows the same pattern as the psychological development of the individual. Just as the child must overcome his Oedipal hatred of his father and learn to identify with him, so mankind had to overcome its hostile feelings toward the primal father and transform him into a benevolent god. The evolution from totemism through polytheism to monotheism represents a gradual victory of the tender feelings over the hostile ones, a progressive idealization of the father-figure.

But the hostile impulses were never completely overcome. They continued to find expression in religious practices and beliefs, though in increasingly disguised forms. The sacrifice of the god in various mystery religions, the Christian doctrine of the death of the son of God, the persistent undercurrent of rebellion against divine authority in religious thought—all these phenomena can be traced back to the original parricide.

The investigation of totemism has thus led us to a comprehensive theory of the origins of human civilization. Religion, morality, and social organization all arose from the psychological consequences of the primal crime. The killing of the father was the beginning of history, the traumatic event that transformed animal into man, instinct into conscience, horde into society.

This theory may seem fantastic, but it has the advantage of explaining a wide range of otherwise puzzling phenomena. It shows us why religion is characterized by such profound ambivalence, why guilt feelings are so universal and so intense, why the Oedipal conflict is a universal phase of human development, and why totemic symbolism persists in the religions and cultures of civilized peoples.

Moreover, the theory helps us to understand the psychological function of religious and moral institutions. They serve not only to regulate social behavior and provide comfort in the face of life's uncertainties, but also to manage the inherited guilt and aggression that are the legacy of our prehistoric ancestors. Religion and morality are thus not merely cultural superstructures, but psychological necessities rooted in the deepest layers of human nature.

The return of totemism in childhood, which we observed in the preceding chapter, now takes on new significance. The child's animal phobias and Oedipal conflicts are not merely individual psychological phenomena, but the recapitulation of the species' primordial experience. In working through these conflicts, the child repeats the psychological evolution of mankind and prepares himself to participate in the cultural institutions that arose from the primal crime.

This ontogenetic recapitulation of phylogenetic development is the link between individual psychology and cultural history. It explains why the study of individual neuroses can illuminate the psychology of primitive peoples, and why the investigation of primitive institutions can help us understand the unconscious mental life of modern man. In both cases we are dealing with the same fundamental psychological forces, the same conflicts between love and hate, the same need to manage guilt and aggression, the same search for a workable relationship between the individual and authority.

The totem meal, as the commemorative repetition of the primal crime, was thus the origin of all later religious and social institutions. It was mankind's first attempt to come to terms with the psychological consequences of the deed that made civilization possible but also burdened it with an ineradicable sense of guilt. Understanding this origin helps us to understand not only the past of human culture, but also its present dilemmas and its future possibilities.`
    }
  ]
};

export const getBookTitle = () => bookContent.title;
export const getBookAuthor = () => bookContent.author;
export const getBookSections = () => bookContent.sections;
export const getBookSection = (id: string) => bookContent.sections.find(section => section.id === id);
export const getFullDocumentContent = () => bookContent.sections.map(section => section.content).join('\n\n');