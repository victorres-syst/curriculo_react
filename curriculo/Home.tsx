import React from 'react'
import { ScrollView, View, Image, StyleSheet, Text, TouchableOpacity, Linking } from 'react-native'
import { Section } from './Section'

export const Home = () => {
  const profile = {
    name: 'Victor Torres Silva de Melo',
    title: 'Estudante de Análise e Desenvolvimento de Sistemas',
    photo: require('./assets/profile.jpg'),
    summary:
      'Estudante de ADS na Faculdade Senac, participei de projetos com o Porto Digital onde utilizei ferramentas como Figma, Trello, HTML, CSS, JavaScript, React e React Native nos projetos chamados "Kickoff (2º semestre) e GrowUP (3º semestre)". O desafio desse semestre será desenvolver um projeto com a Oracle onde teremos acesso a plataformas e todo seu ecossistema de desenvolvimento. Com isso busco uma oportudinade na area de desenvolvimento de software para aplicar meus conhecimentos e crescer profissionalmente.',
    education: [
      {
        degree: 'Análise e Desenvolvimento de Sistemas (Cursando)',
        institution: 'Faculdade Senac',
        period: 'Cursando - Previsão de conclusão Dez/2026',
      },
      {
        degree: 'Técnico em Segurança do Trabalho',
        institution: 'Grau Técnico',
        period: 'Concluído',
      },
    ],
    complementary: [
      '',
    ],
    experience: [
      {
        company: 'Atacado da Construção LTDA',
        role: 'Vendedor e Auxiliar de Estoque',
        period: 'Jan/2017 — Jul/2018',
        bullets: [
          'Auxilar na organização do estoque, atendimento ao cliente e vendas de materiais',
          'Operador da maquina de tintas utilizando o software da Iquini',
          'Reponsavel pelo preenchimento de DANFE dos produtos recebidos e conferência dos mesmos',
        ],
      },
      {
        company: 'Motorista de Aplicativo e Particular',
        role: '',
        period: 'Jan/2020 — Atualmente',
        bullets: [
        ],
      },
    ],
    email: 'qb.torres.vt@gmail.com',
    phone: '+55 81 9 9855-7875',
  }

  const handleEmail = () => Linking.openURL(`mailto:${profile.email}`)
  const handlePhone = () => Linking.openURL(`tel:${profile.phone}`)

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      {/* Cabeçalho com foto e nome */}
      <View style={styles.header}>
        <Image source={profile.photo} style={styles.avatar} />
        <View style={styles.headerText}>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.title}>{profile.title}</Text>
        </View>
      </View>

      {/* Endereço */}
      <Section title="Endereço">
        <Text style={styles.paragraph}>Pernambuco, Recife</Text>
        <Text style={styles.paragraph}>Bairro: Pina</Text>
        <Text style={styles.paragraph}>Rua: Artur Lício</Text>
      </Section>

      {/* Resumo Profissional */}
      <Section title="Resumo">
        <Text style={styles.paragraph}>{profile.summary}</Text>
      </Section>

      {/* Contatos */}
      <Section title="Contato">
        <TouchableOpacity onPress={handleEmail}>
          <Text style={styles.link}>{profile.email}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handlePhone}>
          <Text style={styles.link}>{profile.phone}</Text>
        </TouchableOpacity>
      </Section>

      {/* Formação Educacional */}
      <Section title="Formação Educacional">
        {profile.education.map((item, index) => (
          <View key={index} style={{ marginBottom: 8 }}>
            <Text style={styles.degree}>{item.degree}</Text>
            <Text style={styles.institution}>{item.institution}</Text>
            <Text style={styles.period}>{item.period}</Text>
          </View>
        ))}
      </Section>

      {/* Experiência Profissional */}
      <Section title="Experiência Profissional">
        {profile.experience.map((job, index) => (
          <View key={index} style={{ marginBottom: 12 }}>
            <Text style={styles.degree}>{job.company}</Text>
            <Text style={styles.institution}>{job.role}</Text>
            <Text style={styles.period}>{job.period}</Text>
            {job.bullets.map((b, i) => (
              <Text key={i} style={styles.paragraph}>
                • {b}
              </Text>
            ))}
          </View>
        ))}
      </Section>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7fb',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 12,
    marginRight: 16,
    backgroundColor: '#ddd',
  },
  headerText: {
    flex: 1,
    flexShrink: 1,
  },
  name: {
    fontSize: 35,
    fontWeight: '700',
    marginBottom: 4,
  },
  title: {
    fontSize: 14,
    color: '#555',
    lineHeight: 18,
    flexWrap: 'wrap',
    flexShrink: 1,
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
  },
  link: {
    color: '#1a73e8',
    fontSize: 14,
    marginBottom: 6,
  },
  degree: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000ff',
  },
  institution: {
    fontSize: 14,
    color: '#666',
  },
  period: {
    fontSize: 12,
    color: '#999',
  },
})