const grammarTopics = [
 // P1
 ['Indefinite Articles','不定冠詞','a / an'],
 ['Singular and Plural Nouns','單數和複數名詞','one cat / two cats'],
 ['Subject Pronouns','主格代名詞','he, she, it, they'],
 ['The Verb Be','be 動詞','am, is, are'],
 ['Demonstratives','指示詞','this, that, these, those'],
 ['Have and Has','表示擁有的動詞','I have / she has'],
 ['Prepositions of Place','位置介詞','in, on, under'],
 ['Modal Verbs','情態動詞','can / cannot'],
 // P2
 ['Simple Present','一般現在式','I play / he plays'],
 ['Simple Present Questions','一般現在式疑問句','Do you…? / Does she…?'],
 ['Present Continuous','現在進行式','I am reading.'],
 ['There Is and There Are','表示存在的句式','There is a clock.'],
 ['Possessive Adjectives','物主形容詞','my, your, his, her'],
 ['Wh-Questions','特殊疑問句','who, what, where, when'],
 ['Conjunctions','連接詞','and, but, because'],
 ['Simple Past','一般過去式','was, were, played, went'],
 // P3
 ['Quantifiers','數量詞','some / any'],
 ['Countable and Uncountable Nouns','可數和不可數名詞','How many…? / How much…?'],
 ['Comparative Adjectives','形容詞比較級','bigger than'],
 ['Superlative Adjectives','形容詞最高級','the biggest'],
 ['Irregular Verbs','不規則動詞','go → went'],
 ['Future Plans','未來計劃','be going to'],
 ['Object Pronouns','受格代名詞','me, him, her, us, them'],
 ['Mixed Tenses','混合時態','every day, now, yesterday'],
 // P4
 ['Past Continuous','過去進行式','was reading / were drawing'],
 ['Simple Future','一般將來式','will / won’t'],
 ['Modal Verbs','情態動詞','must / should'],
 ['Adverbs of Manner','方式副詞','quietly, carefully, well'],
 ['Adverbs of Frequency','頻率副詞','always, often, never'],
 ['Prepositions of Time','時間介詞','at, on, in'],
 ['Possessive Pronouns','物主代名詞','mine, yours, hers'],
 ['Quantifiers','數量詞','many, much, a few, a little'],
 // P5
 ['Present Perfect','現在完成式','have seen / has seen'],
 ['Present Perfect with Since and For','現在完成式的時間介詞','since Monday / for two days'],
 ['First Conditional','第一類條件句','If it rains, I will stay home.'],
 ['Relative Clauses','關係從句','who, which, where'],
 ['Gerunds and Infinitives','動名詞和不定詞','enjoy drawing / want to draw'],
 ['Adverbs of Degree','程度副詞','too hot / warm enough'],
 ['Question Tags','附加問句','isn’t it? / don’t you?'],
 ['Reflexive Pronouns','反身代名詞','myself, herself, ourselves'],
 // P6
 ['Passive Voice','被動語態','The gate was painted.'],
 ['Reported Speech','間接引語','She said she was tired.'],
 ['Second Conditional','第二類條件句','If I had time, I would go.'],
 ['Past Perfect','過去完成式','The bus had left.'],
 ['Expressing Contrast','表達轉折','although / despite'],
 ['Indirect Questions','間接問句','Could you tell me where it is?'],
 ['Correlative Conjunctions','成對連接詞','either…or / neither…nor'],
 ['Tense Consistency','時態一致性','Yesterday I walked to school.']
];

const topicName = i => grammarTopics[i][0]+'（'+grammarTopics[i][1]+'）';

// Match whole terms before shorter ones, e.g. 物主代名詞 before 名詞.
const grammarTerms = {
 ...Object.fromEntries(grammarTopics.map(([en,zh])=>[zh,en])),
 '元音字母':'Vowel Letters','輔音字母':'Consonant Letters','元音':'Vowel Sound','輔音':'Consonant Sound',
 '名詞':'Noun','冠詞':'Article','代名詞':'Pronoun','主語':'Subject','介詞':'Preposition','動詞':'Verb',
 '形容詞':'Adjective','副詞':'Adverb','疑問詞':'Question Word','連接詞':'Conjunction',
 '單數':'Singular','複數':'Plural','單數名詞':'Singular Noun','複數名詞':'Plural Noun','中心名詞':'Head Noun',
 '第三人稱單數':'Third Person Singular','第三人稱':'Third Person','主格':'Subjective Case','受格':'Objective Case',
 '名詞原形':'Base Form of a Noun','動詞原形':'Base Form of a Verb','原形':'Base Form','動詞表':'Verb Table',
 '動詞 ing 形式':'-ing Form','ing 形式':'-ing Form','助動詞':'Auxiliary Verb','主要動詞':'Main Verb','一般動詞':'Ordinary Verb',
 '規則動詞':'Regular Verbs','縮寫':'Contraction','可數':'Countable','不可數':'Uncountable',
 '可數名詞':'Countable Noun','不可數名詞':'Uncountable Noun','可數複數名詞':'Plural Countable Nouns','可數複數':'Plural Countable Nouns',
 '比較級':'Comparative','最高級':'Superlative','否定句':'Negative Sentence','肯定句':'Affirmative Sentence',
 '問句':'Question','疑問句':'Question','答句':'Answer','否定式':'Negative Form','時態':'Tense','時間詞':'Time Expression',
 '時態後移':'Backshift','過去分詞':'Past Participle','過去式':'Past Tense','現在式':'Present Tense','進行式':'Continuous Form',
 '時間線索':'Time Clue','頻率':'Frequency','頻率詞':'Adverbs of Frequency','從句':'Subordinate Clause','小句':'Clause',
 '動名詞':'Gerund','不定詞':'Infinitive','主動語態':'Active Voice','直接引語':'Direct Speech','直接問題':'Direct Question',
 '讓步':'Concession','條件句':'Conditional Sentence','程度':'Degree','反身':'Reflexive','校對':'Proofreading','過去形式':'Past Form','時間起點':'Starting Point','時長':'Duration'
};
const termPattern = new RegExp('（[^（）]*）|'+Object.keys(grammarTerms)
 .sort((a,b)=>b.length-a.length)
 .map(k=>k==='動詞表'?'動詞表(?!達|示)':k==='小句'?'小句(?!子)':k)
 .join('|'),'g');
function bilingual(text,seen=new Set()){
 return text.replace(termPattern,zh=>{
  if(zh.startsWith("（")||seen.has(zh))return zh;
  seen.add(zh);
  return grammarTerms[zh]+'（'+zh+'）';
 }).replace(/「([A-Za-z -]+（[^）]+）)」/g,'$1').replace(/([一-鿿])([A-Z][a-z]+(?: [A-Za-z]+)*（)/g,'$1 $2').trim();
}
