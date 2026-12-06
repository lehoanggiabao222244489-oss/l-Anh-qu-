import test from 'node:test';
import assert from 'node:assert/strict';
import {
  toIngForm,
  normalizeAnswer,
  checkExerciseAnswer,
  gradeSection,
  searchVerbDictionary,
} from './grammarEngine';
import { EXERCISE_SECTIONS, MIND_MAP_NODES, VERB_DICTIONARY } from '../data/grammarData';

test('toIngForm handles all standard and edge spelling rules', () => {
  assert.equal(toIngForm('read')?.result, 'reading');
  assert.equal(toIngForm('write')?.result, 'writing');
  assert.equal(toIngForm('make')?.result, 'making');
  assert.equal(toIngForm('see')?.result, 'seeing');
  assert.equal(toIngForm('be')?.result, 'being');
  assert.equal(toIngForm('lie')?.result, 'lying');
  assert.equal(toIngForm('tie')?.result, 'tying');
  assert.equal(toIngForm('swim')?.result, 'swimming');
  assert.equal(toIngForm('stop')?.result, 'stopping');
  assert.equal(toIngForm('begin')?.result, 'beginning');
  assert.equal(toIngForm('open')?.result, 'opening');
  assert.equal(toIngForm('visit')?.result, 'visiting');
  assert.equal(toIngForm('fix')?.result, 'fixing');
  assert.equal(toIngForm('play')?.result, 'playing');

  const travelRes = toIngForm('travel');
  assert.equal(travelRes?.result, 'travelling');
  assert.equal(travelRes?.altResult, 'traveling');

  assert.equal(toIngForm('   '), null);
});

test('normalizeAnswer and checkExerciseAnswer handle casing, extra spaces, and alternatives', () => {
  assert.equal(normalizeAnswer('  Not   to   Wait. '), 'not to wait');
  assert.equal(normalizeAnswer('I’m'), "i'm");

  assert.equal(checkExerciseAnswer('not   to wait', ['not to wait']), 'correct');
  assert.equal(checkExerciseAnswer('traveling', ['travelling', 'traveling']), 'correct');
  assert.equal(checkExerciseAnswer('travelling', ['travelling', 'traveling']), 'correct');
  assert.equal(checkExerciseAnswer('to touch', ['touching']), 'incorrect');
  assert.equal(checkExerciseAnswer('   ', ['touching']), 'empty');
});

test('gradeSection calculates correct, incorrect, empty, and percentage accurately', () => {
  const section = EXERCISE_SECTIONS[0]; // 5 spelling questions
  const summary = gradeSection(section.questions, {
    's1-q1': 'writing',
    's1-q2': 'swimming',
    's1-q3': 'lieing', // wrong
  });

  assert.equal(summary.total, 5);
  assert.equal(summary.correct, 2);
  assert.equal(summary.incorrect, 1);
  assert.equal(summary.empty, 2);
  assert.equal(summary.percentage, 40);
});

test('searchVerbDictionary ranks exact matches first and filters properly', () => {
  const stopResults = searchVerbDictionary('stop', VERB_DICTIONARY);
  assert.ok(stopResults.length >= 1);
  assert.equal(stopResults[0].id, 'stop');

  const usedResults = searchVerbDictionary('used to', VERB_DICTIONARY);
  assert.ok(usedResults.some((item) => item.id === 'used-to'));

  const emptyResults = searchVerbDictionary('zzzznotaverb', VERB_DICTIONARY);
  assert.equal(emptyResults.length, 0);
});

test('streamlined dataset has 11 mind map nodes and 25 valid questions across 5 types', () => {
  assert.equal(MIND_MAP_NODES.length, 11);
  assert.equal(EXERCISE_SECTIONS.length, 5);
  const totalQuestions = EXERCISE_SECTIONS.reduce((acc, s) => acc + s.questions.length, 0);
  assert.equal(totalQuestions, 25);

  for (const sec of EXERCISE_SECTIONS) {
    for (const q of sec.questions) {
      assert.ok(q.acceptedAnswers.length >= 1, `Question ${q.id} must have acceptedAnswers`);
      assert.ok(q.explanation.length > 5, `Question ${q.id} must have explanation`);
    }
  }
});
