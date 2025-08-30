import React, { useState } from "react";
import "./Masters.css"; // Make sure CSS is updated

const mastersData = [
  {
    name: "Gautama Buddha",
    image: "/images/buddha.jpg",
    teaching:
      "Buddha's teachings focus on mindfulness, compassion, and liberation from suffering through the Eightfold Path.",
    history: `Gautama Buddha, born Siddhartha Gautama around 563 BCE in Lumbini (modern-day Nepal), was a prince of the Shakya clan... , The Four Noble Truths
The 
Four Noble Truths
 are teachings essential to the Buddhist way of life. For Buddhists, they describe the truth of the universe and the nature of reality and 
suffering
.

The 
Dhammapada
 states that: Mind precedes all mental states. Mind is their chief; they are all mind-wrought. If with an impure mind a person speaks or acts, suffering follows him like the wheel that follows the foot of the ox (Dhammapada 1). This verse shows that understanding is a key belief in Buddhism., The Four Noble Truths in more detail

Dukkha
 – life is unsatisfactory and full of suffering. While desires might be temporarily fulfilled, physical, emotional or mental suffering cannot be avoided.

Samudaya
 – suffering is caused by desire or craving. Craving, or 
tanha
, keeps humans attached to existence. It means that humans are 
reincarnated
 again and again, or ‘arise’ again and again. Samudaya means ‘arising’.

Nirodha
 – an end to craving is an end to suffering. Nirodha means ‘cessation’ or stopping. It is possible for Buddhists to break the cycle of craving and arising. When they break this cycle, they become free from rebirth and will no longer be born into another life of suffering.

Magga
 – to end their craving, Buddhists must follow the 
Noble Eightfold Path
. Once they have accepted the first three truths, a Buddhist might choose to follow the Buddha’s teaching in order to stop craving. This path is called ‘magga’, or the Noble Eightfold Path., Samsara, nirvana and enlightenment

Samsara
 is the continuous cycle of birth, death and rebirth. Buddhists aim to escape from this cycle. They believe that samsara is where suffering happens, and therefore freedom from samsara means an end to suffering.


Nirvana
 means ‘blowing out’, as a candle is blown out. Nirvana can be understood as finally being free from the cycle of samsara, which means that the soul is no longer reborn. The soul is finally blown out and is free from suffering.

A Buddha is an 
enlightened
 being, or ‘one who is awake’. Enlightenment is necessary to attain nirvana. Enlightenment is a state of complete understanding and complete compassion.

The Dhammapada teaches that:

Hatred is never appeased by hatred in this world. By non-hatred alone is hatred appeased. This is a law eternal.
— Dhammapada 5
This is an example of what a Buddhist needs to understand in order to become an enlightened being (ie achieve nirvana). Hatred is one of the Three Poisons, which are the roots of suffering. Hatred must be overcome in order to achieve enlightenment.

Mahayana and Theravada understandings of enlightenment

Mahayana
 and 
Theravada
 Buddhists have different understandings of enlightenment. Mahayana Buddhists follow the path of the 
Bodhisattva
 and Theravada Buddhists follow the path of the 
Arhat
.

A Bodhisattva (in the Mahayana tradition) is a being who has attained enlightenment but choses to remain in samsara until all other beings have been freed from suffering. Siddhartha, who later became the Buddha, attained enlightenment and remained to pass on his insights. This is called nirvana with remainder, as his body remained on Earth. When the Buddha died, he achieved nirvana without remainder, or final nirvana.

An Arhat (in the Theravada tradition) is a person who has attained enlightenment through perfect understanding and perfect compassion. At death, they will not be reborn into samsara, but will have achieved nirvana.

`
   },
  {
    name: "Swami Vivekananda",
    image: "/images/vivekananda.jpg",
    teaching: "Vedanta philosophy, self-realization, and service to humanity.",
    history: `Swami Vivekananda was an Indian monk and philosopher whose history is marked by his pivotal role in introducing Indian spiritual traditions to the West and his work for the upliftment of the masses. His teachings emphasized the divinity of the soul, the oneness of existence, and the importance of selfless service to humanity as a path to spiritual realization. He advocated for a universal religion that fostered harmony and promoted the spiritual and material betterment of society, which contributed to the rise of Indian nationalism.
 
History
Birth and Early Life:
Born Narendranath Dutta on January 12, 1863, in Calcutta, he came from a Bengali family and received a broad education, exposing him to both Hindu scriptures and Western philosophy. 
Meeting Sri Ramakrishna:
His spiritual awakening intensified after meeting the mystic Sri Ramakrishna, whose teachings he synthesized with his own internalization of Advaita Vedanta philosophy. 
Parliament of Religions (1893):
Vivekananda gained international fame at the World's Parliament of Religions in Chicago, where he presented a message of universal harmony and tolerance. 
Establishment of Vedanta Societies:
He established Vedanta societies in the West, such as the Vedanta Society of New York, to spread Hindu philosophy. 
Founding the Ramakrishna Mission:
He founded the Ramakrishna Mission, an organization dedicated to social service, education, and the propagation of Vedanta. 
Death:
Swami Vivekananda died on July 4, 1902, but his work continued through the organization he established. 
Teachings
Divinity of the Soul:
He taught that the soul is inherently divine and that the goal of life is to manifest this inner divinity. 
Oneness of Existence:
A core tenet of his philosophy is that the entire universe is a manifestation of one ultimate reality (Brahman) and that all humanity is interconnected. 
Universal Religion:
He advocated for a universal religion that transcends all sectarian boundaries, believing that all faiths are different paths to the same ultimate goal. 
Practical Vedanta:
Vivekananda linked spirituality with social action, emphasizing selfless service to fellow beings as the most effective path to self-realization. 
Empowerment and Social Reform:
He urged Indians to embrace their cultural pride, eliminate superstitions, and work for the social and economic upliftment of the masses, which included advocating for education for women. 
Self-Reliance and Fearlessness:
He encouraged his followers to cultivate inner strength, physical fitness, and a fearless attitude to overcome challenges. .`
  },
  {
    name: "Lao Tzu",
    image: "/images/laotzu.jpg",
    teaching: "Taoism, harmony with nature, simplicity, humility, and non-action (Wu Wei).",
    history: `Lao Tzu, also known as Laozi, was an ancient Chinese philosopher and the reputed author of the Tao Te Ching, a foundational text of Taoism that emphasizes living in harmony with the Tao, or “the Way,” which represents the natural order of the universe. Thought to have lived during the 6th century BCE, though some scholars suggest later dates, Lao Tzu is often depicted as a contemporary of Confucius, with legends recounting their brief meeting where Lao Tzu advised Confucius on humility and simplicity. His teachings focus on the principles of wu wei (effortless action), simplicity, naturalness, and compassion, advocating that true wisdom and strength lie in yielding, much like water that nourishes all yet seeks the lowest place. Instead of striving against the natural flow of life, Lao Tzu encouraged embracing stillness, detachment, and balance, which leads to inner peace and harmony with the world. Historically, little is known with certainty about Lao Tzu’s life; some accounts claim he was an archivist at the Zhou dynasty court, while others say he grew disillusioned with society’s corruption and withdrew into seclusion, leaving behind the Tao Te Ching as his only legacy. Regardless of the uncertainty surrounding his existence, Lao Tzu’s philosophy has profoundly influenced Chinese culture, spiritual traditions, and global thought, shaping not only Taoism but also Chinese medicine, martial arts, governance, and later, even inspiring Western philosophies on simplicity and holistic living.`
  },
  {
    name: "Rumi",
    image: "/images/rumi.jpg",
    teaching: "Love, spiritual unity, and devotion through poetry and the Sufi path.",
    history: `Jalāl ad-Dīn Muhammad Rūmī, more widely known simply as Rumi, was a 13th-century Persian poet, Islamic scholar, Sufi mystic, and spiritual teacher whose works have transcended cultures, languages, and religions to inspire people across the world for centuries. Born in 1207 in Balkh (present-day Afghanistan) and later settling in Konya (modern-day Turkey) after his family fled the Mongol invasions, Rumi grew up immersed in Islamic scholarship, theology, and spirituality under the guidance of his father, Baha al-Din Walad, a respected mystic and preacher. Initially recognized as a learned jurist and religious teacher, Rumi’s life took a profound turn when he encountered the wandering dervish Shams-e-Tabrizi in 1244, whose friendship and spiritual companionship transformed Rumi from a sober scholar into an ecstatic poet and mystic devoted to divine love. Their intense bond, often described as a meeting of souls, awakened in Rumi a vision of love as the ultimate path to God, transcending rituals, doctrines, and intellectualism. After Shams’ mysterious disappearance—believed to have been due to jealousy and possibly even murder by Rumi’s own followers—Rumi channeled his grief and longing into poetry that expressed the pain of separation and the joy of union with the divine, producing some of the most celebrated mystical verses in history. His magnum opus, the Masnavi (six volumes of spiritual poetry often called the “Qur’an in Persian”), along with his Divan-e-Shams-e-Tabrizi, are filled with parables, allegories, and lyrical reflections that teach love, compassion, humility, surrender, and the idea that God resides within all beings. Rumi’s central teaching revolves around the transformative power of love—both human and divine—as the key to breaking the ego and experiencing unity with the eternal; he saw love as a fire that burns away illusions, a force that transcends boundaries of creed, culture, and language. His symbolism often drew from nature, music, and dance, with the whirling of dervishes (Sema) becoming both a physical expression of devotion and a metaphor for the soul’s turning toward God. Though deeply rooted in Islamic Sufi tradition, Rumi’s universal message of love and spiritual awakening has reached far beyond its origins, making him one of the most widely read poets in the West and a bridge between East and West. Even centuries after his death in 1273, when he was laid to rest in Konya—where his shrine, the Mevlana Mausoleum, remains a site of pilgrimage—Rumi’s verses continue to inspire seekers, poets, philosophers, and ordinary readers alike with their timeless reminder that life’s true purpose is to dissolve in love, to embrace unity with the divine, and to see all creation as a mirror of the Beloved.`
  },
  {
    name: "Paramahansa Yogananda",
    image: "/images/yogananda.jpg",
    teaching: "Kriya Yoga, meditation, self-realization, and spiritual awakening.",
    history: `Paramhansa Yogananda, born Mukunda Lal Ghosh in 1893 in Gorakhpur, India, was a pioneering spiritual master who introduced millions in the West to the ancient science of yoga and the philosophy of self-realization through his life and teachings. From childhood, Yogananda displayed an intense spiritual yearning, experiencing deep meditations and visions, and was guided by a series of saintly figures until he met his guru, Swami Sri Yukteswar, who trained him in the discipline of Kriya Yoga, an advanced meditation technique said to accelerate spiritual evolution. Yogananda believed that the ultimate purpose of human life is union with the Divine, achieved not through blind belief but through direct personal experience of God in meditation, a theme that became the essence of his teachings. In 1920, responding to an inner call, he journeyed to the United States as India’s delegate to an international congress of religious leaders, where his lecture on “The Science of Religion” captivated audiences and marked the beginning of his lifelong mission to spread yoga and spirituality worldwide. Settling in America, he founded the Self-Realization Fellowship (SRF), an organization dedicated to disseminating his teachings on Kriya Yoga, meditation, balanced living, and the unity of all religions. Yogananda’s presence and message struck a chord with Western seekers, offering a blend of Eastern wisdom and practical spirituality that emphasized harmony between material progress and inner awakening. His landmark book, Autobiography of a Yogi, published in 1946, became one of the most influential spiritual classics of the 20th century, introducing countless readers to concepts such as the guru-disciple relationship, miraculous experiences of saints, the universality of spiritual truths, and the scientific path of Kriya Yoga. Through his writings and lectures, he emphasized the importance of self-discipline, meditation, devotion, and service, teaching that all religions are diverse paths leading to the same ultimate truth, and that God can be directly realized as bliss and inner light. Yogananda was also a visionary who foresaw the blending of science and spirituality, often speaking about energy, vibrations, and consciousness in ways that resonate with modern thought. His life was not only one of deep meditation but also of tireless service, as he sought to uplift humanity by bridging East and West, showing that spiritual truths are universal and eternal. Passing away in 1952 during a speech in Los Angeles, Yogananda left behind not only institutions like SRF and Yogoda Satsanga Society of India but also a global legacy of seekers inspired by his message of self-realization, divine love, and the possibility of living in constant awareness of God’s presence. Today, his teachings continue to inspire millions worldwide, reminding humanity that true freedom and joy come from within, through the stillness of meditation, the practice of Kriya Yoga, and the realization that each soul is a reflection of the infinite Divine.`
  }
  // Add more masters as needed
];

function Masters() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [search, setSearch] = useState("");

  const filteredMasters = mastersData.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  const openModal = (index) => setSelectedIndex(index);
  const closeModal = () => setSelectedIndex(null);
  const prevMaster = () =>
    setSelectedIndex((prev) => (prev === 0 ? filteredMasters.length - 1 : prev - 1));
  const nextMaster = () =>
    setSelectedIndex((prev) => (prev === filteredMasters.length - 1 ? 0 : prev + 1));

  return (
    <section id="masters" className="masters">
      <h2>Masters of Wisdom</h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search master..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-bar"
      />

      {/* Carousel */}
      <div className="carousel">
        {filteredMasters.map((m, i) => (
          <div className="card" key={i} onClick={() => openModal(i)}>
            <div className="card-inner">
              <div className="card-front">
                <img src={m.image} alt={m.name} />
                <h3>{m.name}</h3>
              </div>
              <div className="card-back">
                <p>{m.teaching}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedIndex !== null && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-btn" onClick={closeModal}>
              &times;
            </span>
            <img
              src={filteredMasters[selectedIndex].image}
              alt={filteredMasters[selectedIndex].name}
            />
            <h2>{filteredMasters[selectedIndex].name}</h2>
            <p>
              <strong>Teaching:</strong> {filteredMasters[selectedIndex].teaching}
            </p>
            <p>
              <strong>History:</strong> {filteredMasters[selectedIndex].history}
            </p>

            <div className="modal-nav">
              <button onClick={prevMaster}>Previous</button>
              <button onClick={nextMaster}>Next</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Masters;
