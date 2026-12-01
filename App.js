import React, { useMemo, useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity, TextInput, StyleSheet, StatusBar } from 'react-native';

const COLORS = { bg: '#F3F7FB', navy: '#152B48', blue: '#356AE6', teal: '#19A58B', white: '#FFFFFF', text: '#1C2A3A', muted: '#718096', border: '#E1E9F2', gold: '#F4B740' };
const QUIZZES = {
  'Математика': { topic: 'Линейные уравнения', questions: [
    { q: 'Реши: 3x + 7 = 22', options: ['x = 3', 'x = 5', 'x = 7'], correct: 1, explain: 'Вычитаем 7: 3x = 15. Делим на 3: x = 5.' },
    { q: 'Реши: 5x − 10 = 20', options: ['x = 2', 'x = 4', 'x = 6'], correct: 2, explain: 'Прибавляем 10: 5x = 30. Делим на 5: x = 6.' },
    { q: 'Реши: 2(x + 4) = 18', options: ['x = 5', 'x = 9', 'x = 4'], correct: 0, explain: 'Делим на 2: x + 4 = 9. Вычитаем 4: x = 5.' }
  ]},
  'Физика': { topic: 'Плотность вещества', questions: [
    { q: 'Как вычислить плотность?', options: ['ρ = V / m', 'ρ = m / V', 'ρ = m · V'], correct: 1, explain: 'Плотность равна массе, делённой на объём: ρ = m/V.' },
    { q: 'Масса 200 г, объём 50 см³. Плотность?', options: ['4 г/см³', '10 г/см³', '250 г/см³'], correct: 0, explain: 'ρ = 200 / 50 = 4 г/см³.' },
    { q: 'Основная единица плотности в СИ?', options: ['кг/м³', 'м/с', 'Н'], correct: 0, explain: 'В системе СИ плотность измеряется в килограммах на кубический метр (кг/м³).' }
  ]},
  'Биология': { topic: 'Строение листа', questions: [
    { q: 'Как называется процесс образования органических веществ на свету?', options: ['Испарение', 'Фотосинтез', 'Дыхание'], correct: 1, explain: 'Фотосинтез — образование органических веществ с использованием энергии света.' },
    { q: 'Какую функцию выполняют жилки листа?', options: ['Транспорт веществ и опора', 'Только окраска', 'Привлекают насекомых'], correct: 0, explain: 'Жилки проводят воду и растворённые вещества, а также поддерживают лист.' },
    { q: 'Какой пигмент придаёт листьям зелёный цвет?', options: ['Гемоглобин', 'Хлорофилл', 'Меланин'], correct: 1, explain: 'Зелёный цвет листьев связан с пигментом хлорофиллом.' }
  ]}
};

function Button({ title, onPress, variant='primary' }) { return <TouchableOpacity onPress={onPress} style={[styles.button, variant==='secondary' && styles.buttonSecondary]} activeOpacity={0.85}><Text style={[styles.buttonText, variant==='secondary' && styles.buttonSecondaryText]}>{title}</Text></TouchableOpacity>; }
function Card({ children, style }) { return <View style={[styles.card, style]}>{children}</View>; }

export default function App() {
  const [tab, setTab] = useState('Главная');
  const [subject, setSubject] = useState('Математика');
  const [quizIndex, setQuizIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(0);
  const [labTopic, setLabTopic] = useState('');
  const [labAim, setLabAim] = useState('');
  const [labObservations, setLabObservations] = useState('');
  const [savedLabs, setSavedLabs] = useState([]);
  const quiz = QUIZZES[subject];
  const question = quiz.questions[quizIndex];

  const startQuiz = (s) => { setSubject(s); setQuizIndex(0); setChoice(null); setChecked(false); setScore(0); setTab('Тренировка'); };
  const checkAnswer = () => { if (choice === null || checked) return; setChecked(true); if (choice === question.correct) setScore(v => v + 1); };
  const nextQuestion = () => {
    if (quizIndex < quiz.questions.length - 1) { setQuizIndex(v => v + 1); setChoice(null); setChecked(false); }
    else { setCompleted(v => v + 1); setTab('Результат'); }
  };
  const saveLab = () => { if (!labTopic.trim()) return; setSavedLabs(v => [{topic: labTopic, aim: labAim, notes: labObservations}, ...v]); setLabTopic(''); setLabAim(''); setLabObservations(''); };
  const nav = ['Главная', 'Тренировка', 'Лабораторная', 'Прогресс'];

  return <SafeAreaView style={styles.safe}><StatusBar barStyle="dark-content" backgroundColor={COLORS.bg}/>
    <View style={styles.header}><View><Text style={styles.brand}>Studix</Text><Text style={styles.headerSub}>Учёба без паники ✨</Text></View><View style={styles.avatar}><Text style={styles.avatarText}>SX</Text></View></View>
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      {tab==='Главная' && <>
        <View style={styles.hero}><Text style={styles.heroSmall}>ПРИВЕТ! 👋</Text><Text style={styles.heroTitle}>Готов учиться{ '\n' }с уверенностью?</Text><Text style={styles.heroText}>Тренируйся, разбирай ошибки и готовься к школьным работам.</Text><Button title="Начать тренировку →" onPress={()=>startQuiz('Математика')}/></View>
        <Text style={styles.sectionTitle}>Выбери предмет</Text>
        {Object.keys(QUIZZES).map((s,i)=><TouchableOpacity key={s} onPress={()=>startQuiz(s)} style={styles.subjectRow}><View style={[styles.subjectIcon,{backgroundColor:['#E8EEFF','#E2F7F1','#FFF2D8'][i]}]}><Text style={styles.subjectEmoji}>{['➗','⚛️','🌿'][i]}</Text></View><View style={{flex:1}}><Text style={styles.subjectName}>{s}</Text><Text style={styles.subjectSub}>{QUIZZES[s].topic} · {QUIZZES[s].questions.length} вопроса</Text></View><Text style={styles.arrow}>›</Text></TouchableOpacity>)}
        <Text style={styles.sectionTitle}>Быстрый доступ</Text><View style={styles.quickGrid}><TouchableOpacity style={styles.quickCard} onPress={()=>setTab('Лабораторная')}><Text style={styles.quickEmoji}>🔬</Text><Text style={styles.quickTitle}>Лабораторная</Text><Text style={styles.quickSub}>Создать отчёт</Text></TouchableOpacity><TouchableOpacity style={styles.quickCard} onPress={()=>setTab('Прогресс')}><Text style={styles.quickEmoji}>📈</Text><Text style={styles.quickTitle}>Мой прогресс</Text><Text style={styles.quickSub}>Посмотреть статистику</Text></TouchableOpacity></View>
      </>}
      {tab==='Тренировка' && <>
        <Text style={styles.sectionTitle}>Тренировка · {subject}</Text><Text style={styles.muted}>{quiz.topic} · Вопрос {quizIndex+1} из {quiz.questions.length}</Text><View style={styles.progressBar}><View style={[styles.progressFill,{width:`${((quizIndex+1)/quiz.questions.length)*100}%`}]} /></View>
        <Card><Text style={styles.question}>{question.q}</Text>{question.options.map((o,i)=><TouchableOpacity key={i} onPress={()=>!checked&&setChoice(i)} style={[styles.option,choice===i&&styles.optionSelected,checked&&i===question.correct&&styles.optionCorrect,checked&&choice===i&&i!==question.correct&&styles.optionWrong]}><Text style={styles.optionText}>{String.fromCharCode(65+i)}. {o}</Text></TouchableOpacity>)}
        {!checked?<Button title="Проверить ответ" onPress={checkAnswer}/>:<><View style={styles.feedback}><Text style={styles.feedbackTitle}>{choice===question.correct?'Верно! 🎉':'Разберём ошибку 💡'}</Text><Text style={styles.feedbackText}>{question.explain}</Text></View><Button title={quizIndex===quiz.questions.length-1?'Завершить':'Следующий вопрос →'} onPress={nextQuestion}/></>}</Card><Button title="← К предметам" variant="secondary" onPress={()=>setTab('Главная')}/>
      </>}
      {tab==='Результат' && <Card style={styles.resultCard}><Text style={styles.resultEmoji}>🎉</Text><Text style={styles.resultTitle}>Тренировка завершена!</Text><Text style={styles.resultScore}>{score} / {quiz.questions.length}</Text><Text style={styles.muted}>Правильных ответов в тренировке по {subject}</Text><Text style={styles.bodyText}>Продолжай практиковаться — регулярные короткие занятия помогают лучше запоминать темы.</Text><Button title="Ещё раз" onPress={()=>startQuiz(subject)}/><Button title="На главную" variant="secondary" onPress={()=>setTab('Главная')}/></Card>}
      {tab==='Лабораторная' && <><Text style={styles.sectionTitle}>Конструктор Л/Р</Text><Text style={styles.muted}>Заполни свои наблюдения — приложение сохранит черновик отчёта.</Text><Card><Text style={styles.fieldLabel}>Тема работы *</Text><TextInput style={styles.input} placeholder="Например: Изучение листа" value={labTopic} onChangeText={setLabTopic}/><Text style={styles.fieldLabel}>Цель</Text><TextInput style={styles.input} placeholder="Что хотим выяснить?" value={labAim} onChangeText={setLabAim}/><Text style={styles.fieldLabel}>Наблюдения / результаты</Text><TextInput style={[styles.input,styles.textArea]} multiline placeholder="Запиши реальные наблюдения..." value={labObservations} onChangeText={setLabObservations}/><Button title="Сохранить отчёт" onPress={saveLab}/></Card><Text style={styles.sectionTitle}>Сохранённые отчёты ({savedLabs.length})</Text>{savedLabs.map((l,i)=><Card key={i}><Text style={styles.labSavedTitle}>{l.topic}</Text>{l.aim?<Text style={styles.bodyText}>Цель: {l.aim}</Text>:null}{l.notes?<Text style={styles.bodyText}>Наблюдения: {l.notes}</Text>:null}</Card>)}{savedLabs.length===0&&<Text style={styles.empty}>Пока отчётов нет. Создай первый выше.</Text>}</>}
      {tab==='Прогресс' && <><Text style={styles.sectionTitle}>Мой прогресс</Text><View style={styles.statsRow}><Card style={styles.statCard}><Text style={styles.statNumber}>{completed}</Text><Text style={styles.statLabel}>Тренировок</Text></Card><Card style={styles.statCard}><Text style={styles.statNumber}>{savedLabs.length}</Text><Text style={styles.statLabel}>Отчётов Л/Р</Text></Card></View><Card><Text style={styles.progressTitle}>Продолжай в своём темпе 🌱</Text><Text style={styles.bodyText}>Выбирай тему, проходи короткие тренировки и сохраняй лабораторные отчёты. Здесь будут отображаться твои результаты.</Text></Card><Button title="Начать тренировку" onPress={()=>startQuiz('Математика')}/></>}
    </ScrollView>
    <View style={styles.nav}>{nav.map(n=><TouchableOpacity key={n} style={[styles.navItem,tab===n&&styles.navActive]} onPress={()=>setTab(n)}><Text style={[styles.navText,tab===n&&styles.navTextActive]}>{({'Главная':'⌂','Тренировка':'✎','Лабораторная':'⚗','Прогресс':'▥'})[n]}</Text><Text style={[styles.navLabel,tab===n&&styles.navTextActive]}>{n}</Text></TouchableOpacity>)}</View>
  </SafeAreaView>;
}

const styles=StyleSheet.create({safe:{flex:1,backgroundColor:COLORS.bg},header:{paddingHorizontal:20,paddingVertical:14,flexDirection:'row',justifyContent:'space-between',alignItems:'center'},brand:{fontSize:23,fontWeight:'900',color:COLORS.navy},headerSub:{fontSize:12,color:COLORS.muted,marginTop:2},avatar:{width:42,height:42,borderRadius:14,backgroundColor:'#DFE9FF',alignItems:'center',justifyContent:'center'},avatarText:{fontWeight:'900',color:COLORS.blue},content:{paddingHorizontal:18,paddingBottom:24},hero:{backgroundColor:COLORS.navy,borderRadius:24,padding:22,marginBottom:22},heroSmall:{color:'#9DC2FF',fontWeight:'800',fontSize:12,letterSpacing:1},heroTitle:{fontSize:28,fontWeight:'900',color:COLORS.white,marginTop:9,lineHeight:34},heroText:{fontSize:14,color:'#D6E1F2',lineHeight:21,marginTop:9,marginBottom:18},button:{backgroundColor:COLORS.blue,borderRadius:14,paddingVertical:14,paddingHorizontal:16,alignItems:'center',marginTop:12},buttonText:{color:COLORS.white,fontWeight:'800',fontSize:15},buttonSecondary:{backgroundColor:'#E8EEF6'},buttonSecondaryText:{color:COLORS.navy},sectionTitle:{fontSize:19,fontWeight:'900',color:COLORS.navy,marginTop:12,marginBottom:12},subjectRow:{backgroundColor:COLORS.white,borderRadius:17,padding:13,flexDirection:'row',alignItems:'center',marginBottom:10,borderWidth:1,borderColor:COLORS.border},subjectIcon:{width:46,height:46,borderRadius:14,alignItems:'center',justifyContent:'center',marginRight:12},subjectEmoji:{fontSize:23},subjectName:{fontWeight:'800',fontSize:15,color:COLORS.text},subjectSub:{fontSize:12,color:COLORS.muted,marginTop:4},arrow:{fontSize:25,color:COLORS.muted},quickGrid:{flexDirection:'row',gap:10},quickCard:{flex:1,backgroundColor:COLORS.white,borderRadius:18,padding:16,borderWidth:1,borderColor:COLORS.border},quickEmoji:{fontSize:24,marginBottom:10},quickTitle:{fontSize:14,fontWeight:'800',color:COLORS.text},quickSub:{fontSize:11,color:COLORS.muted,marginTop:4},muted:{fontSize:13,color:COLORS.muted,marginBottom:12},progressBar:{height:7,backgroundColor:'#E1E9F2',borderRadius:8,overflow:'hidden',marginBottom:16},progressFill:{height:7,backgroundColor:COLORS.teal,borderRadius:8},card:{backgroundColor:COLORS.white,borderRadius:20,padding:18,marginBottom:14,borderWidth:1,borderColor:COLORS.border},question:{fontSize:19,fontWeight:'800',color:COLORS.navy,marginBottom:14,lineHeight:26},option:{padding:14,borderWidth:1,borderColor:COLORS.border,borderRadius:13,marginBottom:9},optionSelected:{borderColor:COLORS.blue,backgroundColor:'#EEF3FF'},optionCorrect:{borderColor:COLORS.teal,backgroundColor:'#E8F8F3'},optionWrong:{borderColor:'#E36A6A',backgroundColor:'#FFF0F0'},optionText:{color:COLORS.text,fontSize:14,fontWeight:'600'},feedback:{backgroundColor:'#F0F7F5',padding:13,borderRadius:12,marginTop:5},feedbackTitle:{fontWeight:'900',color:COLORS.teal,marginBottom:6},feedbackText:{color:COLORS.text,lineHeight:20,fontSize:13},resultCard:{alignItems:'center',paddingVertical:28},resultEmoji:{fontSize:44},resultTitle:{fontSize:22,fontWeight:'900',color:COLORS.navy,marginTop:10},resultScore:{fontSize:40,fontWeight:'900',color:COLORS.blue,marginVertical:14},bodyText:{color:COLORS.text,lineHeight:21,fontSize:14,marginTop:8},fieldLabel:{fontSize:13,fontWeight:'800',color:COLORS.navy,marginTop:12,marginBottom:7},input:{borderWidth:1,borderColor:COLORS.border,borderRadius:12,padding:12,fontSize:14,color:COLORS.text,backgroundColor:'#FAFCFE'},textArea:{minHeight:105,textAlignVertical:'top'},labSavedTitle:{fontSize:16,fontWeight:'900',color:COLORS.navy},empty:{color:COLORS.muted,textAlign:'center',padding:18},statsRow:{flexDirection:'row',gap:10},statCard:{flex:1,alignItems:'center',paddingVertical:22},statNumber:{fontSize:32,fontWeight:'900',color:COLORS.blue},statLabel:{fontSize:12,color:COLORS.muted,marginTop:6},progressTitle:{fontWeight:'900',fontSize:17,color:COLORS.navy},nav:{flexDirection:'row',paddingVertical:8,paddingHorizontal:6,backgroundColor:COLORS.white,borderTopWidth:1,borderTopColor:COLORS.border},navItem:{flex:1,alignItems:'center',paddingVertical:6,borderRadius:12},navActive:{backgroundColor:'#EEF3FF'},navText:{fontSize:18,color:COLORS.muted},navLabel:{fontSize:10,color:COLORS.muted,marginTop:3},navTextActive:{color:COLORS.blue,fontWeight:'900'}});
