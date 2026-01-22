import Parse from '../lib/parse';

const Montage = Parse.Object.extend('Montage');

export const getMontage = async (id: string) => {
  const montage = await new Parse.Query(Montage).equalTo('objectId', id).notEqualTo('deleted', true).first();
  if (!montage) {
    throw Error('Montage not found');
  }
  const montageJSON = montage.toJSON();

  return montageJSON;
};
