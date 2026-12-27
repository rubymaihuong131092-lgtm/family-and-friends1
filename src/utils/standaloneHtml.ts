import {
  COLLOCATIONS_DATA,
  COLLOCATION_QUIZ_SETS,
  GRAMMAR_QUIZ_SETS,
  SKG_BRAND,
  SKG_PHOTOS,
  STARTER_VOCAB,
  TRAIN_SENTENCES,
  VOCAB_PHOTO_MAP,
  VOCAB_SHEETS,
} from '../data/skgData';
import {
  UNIT1_COLLOCATIONS,
  UNIT1_COLLOCATION_QUIZ_SETS,
  UNIT1_GRAMMAR_QUIZ_SETS,
  UNIT1_PHOTO_MAP,
  UNIT1_SHEETS,
  UNIT1_TRAIN_SENTENCES,
  UNIT1_VOCAB,
} from '../data/unit1Data';
import {
  UNIT2_COLLOCATIONS,
  UNIT2_COLLOCATION_QUIZ_SETS,
  UNIT2_GRAMMAR_QUIZ_SETS,
  UNIT2_PHOTO_MAP,
  UNIT2_SHEETS,
  UNIT2_SINGLE_PHOTOS,
  UNIT2_TRAIN_SENTENCES,
  UNIT2_VOCAB,
} from '../data/unit2Data';
import {
  UNIT3_COLLOCATIONS,
  UNIT3_COLLOCATION_QUIZ_SETS,
  UNIT3_GRAMMAR_QUIZ_SETS,
  UNIT3_PHOTO_MAP,
  UNIT3_SHEETS,
  UNIT3_SINGLE_PHOTOS,
  UNIT3_TRAIN_SENTENCES,
  UNIT3_VOCAB,
} from '../data/unit3Data';
import {
  UNIT4_COLLOCATIONS,
  UNIT4_COLLOCATION_QUIZ_SETS,
  UNIT4_GRAMMAR_QUIZ_SETS,
  UNIT4_PHOTO_MAP,
  UNIT4_SHEETS,
  UNIT4_SINGLE_PHOTOS,
  UNIT4_TRAIN_SENTENCES,
  UNIT4_VOCAB,
} from '../data/unit4Data';
import {
  UNIT5_COLLOCATIONS,
  UNIT5_COLLOCATION_QUIZ_SETS,
  UNIT5_GRAMMAR_QUIZ_SETS,
  UNIT5_PHOTO_MAP,
  UNIT5_SHEETS,
  UNIT5_TRAIN_SENTENCES,
  UNIT5_VOCAB,
} from '../data/unit5Data';
import {
  UNIT6_COLLOCATIONS,
  UNIT6_COLLOCATION_QUIZ_SETS,
  UNIT6_GRAMMAR_QUIZ_SETS,
  UNIT6_PHOTO_MAP,
  UNIT6_SHEETS,
  UNIT6_TRAIN_SENTENCES,
  UNIT6_VOCAB,
} from '../data/unit6Data';
import {
  UNIT7_COLLOCATIONS,
  UNIT7_COLLOCATION_QUIZ_SETS,
  UNIT7_GRAMMAR_QUIZ_SETS,
  UNIT7_PHOTO_MAP,
  UNIT7_SHEETS,
  UNIT7_TRAIN_SENTENCES,
  UNIT7_VOCAB,
} from '../data/unit7Data';
import {
  UNIT8_COLLOCATIONS,
  UNIT8_COLLOCATION_QUIZ_SETS,
  UNIT8_GRAMMAR_QUIZ_SETS,
  UNIT8_PHOTO_MAP,
  UNIT8_SHEETS,
  UNIT8_TRAIN_SENTENCES,
  UNIT8_VOCAB,
} from '../data/unit8Data';
import {
  UNIT9_COLLOCATIONS,
  UNIT9_COLLOCATION_QUIZ_SETS,
  UNIT9_GRAMMAR_QUIZ_SETS,
  UNIT9_PHOTO_MAP,
  UNIT9_SHEETS,
  UNIT9_TRAIN_SENTENCES,
  UNIT9_VOCAB,
} from '../data/unit9Data';
import {
  UNIT10_COLLOCATIONS,
  UNIT10_COLLOCATION_QUIZ_SETS,
  UNIT10_GRAMMAR_QUIZ_SETS,
  UNIT10_PHOTO_MAP,
  UNIT10_SHEETS,
  UNIT10_TRAIN_SENTENCES,
  UNIT10_VOCAB,
} from '../data/unit10Data';
import {
  UNIT11_COLLOCATIONS,
  UNIT11_COLLOCATION_QUIZ_SETS,
  UNIT11_GRAMMAR_QUIZ_SETS,
  UNIT11_PHOTO_MAP,
  UNIT11_SHEETS,
  UNIT11_TRAIN_SENTENCES,
  UNIT11_VOCAB,
} from '../data/unit11Data';
import {
  UNIT12_COLLOCATIONS,
  UNIT12_COLLOCATION_QUIZ_SETS,
  UNIT12_GRAMMAR_QUIZ_SETS,
  UNIT12_PHOTO_MAP,
  UNIT12_SHEETS,
  UNIT12_TRAIN_SENTENCES,
  UNIT12_VOCAB,
} from '../data/unit12Data';
import {
  UNIT13_COLLOCATIONS,
  UNIT13_COLLOCATION_QUIZ_SETS,
  UNIT13_GRAMMAR_QUIZ_SETS,
  UNIT13_PHOTO_MAP,
  UNIT13_SHEETS,
  UNIT13_TRAIN_SENTENCES,
  UNIT13_VOCAB,
} from '../data/unit13Data';
import {
  UNIT14_COLLOCATIONS,
  UNIT14_COLLOCATION_QUIZ_SETS,
  UNIT14_GRAMMAR_QUIZ_SETS,
  UNIT14_PHOTO_MAP,
  UNIT14_SHEETS,
  UNIT14_TRAIN_SENTENCES,
  UNIT14_VOCAB,
} from '../data/unit14Data';
import {
  UNIT15_COLLOCATIONS,
  UNIT15_COLLOCATION_QUIZ_SETS,
  UNIT15_GRAMMAR_QUIZ_SETS,
  UNIT15_PHOTO_MAP,
  UNIT15_SHEETS,
  UNIT15_TRAIN_SENTENCES,
  UNIT15_VOCAB,
} from '../data/unit15Data';

async function imageToBase64(url: string, maxW = 560, quality = 0.72): Promise<string> {
  try {
    const res = await fetch(url);
    const blob = await res.blob();
    if (blob.type === 'image/png' && url.includes('Logo')) {
      return await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : '');
        reader.readAsDataURL(blob);
      });
    }
    const objUrl = URL.createObjectURL(blob);
    const img = await new Promise<HTMLImageElement | null>((resolve) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = objUrl;
    });
    URL.revokeObjectURL(objUrl);
    if (!img) return '';
    const scale = Math.min(1, maxW / img.width);
    const cv = document.createElement('canvas');
    cv.width = Math.round(img.width * scale);
    cv.height = Math.round(img.height * scale);
    const ctx = cv.getContext('2d');
    if (!ctx) return '';
    ctx.drawImage(img, 0, 0, cv.width, cv.height);
    return cv.toDataURL('image/jpeg', quality);
  } catch {
    return '';
  }
}

/** Exports a complete 100% self-contained single HTML file optimized for Google Sites iframe */
export async function exportStandaloneGoogleSitesHtml(): Promise<void> {
  const [
    logoDataUri,
    heroB64,
    sGreet,
    sN13,
    sN47,
    sN810,
    sCol,
    u1Stat,
    u1Bags,
    u1Room,
    u1Furn,
    u2Toys,
    u2Veh,
    u2Play,
    u2Desc,
    u2Small,
    u3Limbs,
    u3FaceHand,
    u3FeetMouth,
    u3BodyAct,
    u3Arm,
    u4SchoolHome,
    u4Profs1,
    u4Profs2,
    u4FamilyAdj,
    u4Brave,
    u5Playground,
    u5Summer,
    u5ParkPlay,
    u5Preps,
    u6Parents,
    u6Relatives,
    u6Objects,
    u6Actions,
    u7Basics,
    u7Outerwear,
    u7SetsColour,
    u7Actions,
    u8Homes,
    u8Rooms,
    u8Levels,
    u8Extra,
    u9Lunch,
    u9FruitsA,
    u9FruitsB,
    u9Extra,
    u10HairA,
    u10HairB,
    u10Shapes,
    u10Extra,
    u11AnimalsA,
    u11AnimalsB,
    u11Adj,
    u11Zoo,
    u12FoodA,
    u12DrinksA,
    u12DrinksB,
    u12Feelings,
    u13Furniture,
    u13Bedding,
    u14Actions1,
    u14Actions2,
    u14Actions3,
    u14Extra,
    u15Beach1,
    u15Beach2,
    u15Beach3,
    u15Beach4,
  ] = await Promise.all([
    imageToBase64(SKG_BRAND.logoPath, 260, 0.85),
    imageToBase64(SKG_PHOTOS.heroBanner, 760, 0.72),
    imageToBase64(VOCAB_SHEETS.greetings, 720, 0.75),
    imageToBase64(VOCAB_SHEETS.name1to3, 720, 0.75),
    imageToBase64(VOCAB_SHEETS.n4to7, 720, 0.75),
    imageToBase64(VOCAB_SHEETS.n8to10Red, 720, 0.75),
    imageToBase64(VOCAB_SHEETS.colours, 720, 0.75),
    imageToBase64(UNIT1_SHEETS.stationery, 720, 0.75),
    imageToBase64(UNIT1_SHEETS.bagsBooks, 720, 0.75),
    imageToBase64(UNIT1_SHEETS.roomParts, 720, 0.75),
    imageToBase64(UNIT1_SHEETS.furniture, 720, 0.75),
    imageToBase64(UNIT2_SHEETS.toys1, 720, 0.75),
    imageToBase64(UNIT2_SHEETS.vehicles, 720, 0.75),
    imageToBase64(UNIT2_SHEETS.play, 720, 0.75),
    imageToBase64(UNIT2_SHEETS.desc, 720, 0.75),
    imageToBase64(UNIT2_SINGLE_PHOTOS.small, 420, 0.8),
    imageToBase64(UNIT3_SHEETS.limbs, 720, 0.75),
    imageToBase64(UNIT3_SHEETS.faceHand, 720, 0.75),
    imageToBase64(UNIT3_SHEETS.feetMouth, 720, 0.75),
    imageToBase64(UNIT3_SHEETS.bodyAct, 720, 0.75),
    imageToBase64(UNIT3_SINGLE_PHOTOS.arm, 420, 0.8),
    imageToBase64(UNIT4_SHEETS.schoolHome, 720, 0.75),
    imageToBase64(UNIT4_SHEETS.profs1, 720, 0.75),
    imageToBase64(UNIT4_SHEETS.profs2, 720, 0.75),
    imageToBase64(UNIT4_SHEETS.familyAdj, 720, 0.75),
    imageToBase64(UNIT4_SINGLE_PHOTOS.brave, 420, 0.8),
    imageToBase64(UNIT5_SHEETS.playground, 720, 0.75),
    imageToBase64(UNIT5_SHEETS.summer, 720, 0.75),
    imageToBase64(UNIT5_SHEETS.parkPlay, 720, 0.75),
    imageToBase64(UNIT5_SHEETS.preps, 720, 0.75),
    imageToBase64(UNIT6_SHEETS.parents, 720, 0.75),
    imageToBase64(UNIT6_SHEETS.relatives, 720, 0.75),
    imageToBase64(UNIT6_SHEETS.objects, 720, 0.75),
    imageToBase64(UNIT6_SHEETS.actions, 720, 0.75),
    imageToBase64(UNIT7_SHEETS.basics, 720, 0.75),
    imageToBase64(UNIT7_SHEETS.outerwear, 720, 0.75),
    imageToBase64(UNIT7_SHEETS.setsColour, 720, 0.75),
    imageToBase64(UNIT7_SHEETS.actions, 720, 0.75),
    imageToBase64(UNIT8_SHEETS.homes, 720, 0.75),
    imageToBase64(UNIT8_SHEETS.rooms, 720, 0.75),
    imageToBase64(UNIT8_SHEETS.levels, 720, 0.75),
    imageToBase64(UNIT8_SHEETS.extra, 720, 0.75),
    imageToBase64(UNIT9_SHEETS.lunch, 720, 0.75),
    imageToBase64(UNIT9_SHEETS.fruitsA, 720, 0.75),
    imageToBase64(UNIT9_SHEETS.fruitsB, 720, 0.75),
    imageToBase64(UNIT9_SHEETS.extra, 720, 0.75),
    imageToBase64(UNIT10_SHEETS.hairA, 720, 0.75),
    imageToBase64(UNIT10_SHEETS.hairB, 720, 0.75),
    imageToBase64(UNIT10_SHEETS.shapes, 720, 0.75),
    imageToBase64(UNIT10_SHEETS.extra, 720, 0.75),
    imageToBase64(UNIT11_SHEETS.animalsA, 720, 0.75),
    imageToBase64(UNIT11_SHEETS.animalsB, 720, 0.75),
    imageToBase64(UNIT11_SHEETS.adj, 720, 0.75),
    imageToBase64(UNIT11_SHEETS.zoo, 720, 0.75),
    imageToBase64(UNIT12_SHEETS.foodA, 720, 0.75),
    imageToBase64(UNIT12_SHEETS.drinksA, 720, 0.75),
    imageToBase64(UNIT12_SHEETS.drinksB, 720, 0.75),
    imageToBase64(UNIT12_SHEETS.feelings, 720, 0.75),
    imageToBase64(UNIT13_SHEETS.furniture, 720, 0.75),
    imageToBase64(UNIT13_SHEETS.bedding, 720, 0.75),
    imageToBase64(UNIT14_SHEETS.actions1, 720, 0.75),
    imageToBase64(UNIT14_SHEETS.actions2, 720, 0.75),
    imageToBase64(UNIT14_SHEETS.actions3, 720, 0.75),
    imageToBase64(UNIT14_SHEETS.extra, 720, 0.75),
    imageToBase64(UNIT15_SHEETS.beach1, 720, 0.75),
    imageToBase64(UNIT15_SHEETS.beach2, 720, 0.75),
    imageToBase64(UNIT15_SHEETS.beach3, 720, 0.75),
    imageToBase64(UNIT15_SHEETS.beach4, 720, 0.75),
  ]);

  const payload = JSON.stringify({
    brand: SKG_BRAND,
    logo: logoDataUri,
    photos: { hero: heroB64 },
    sheets: {
      greetings: sGreet,
      name1to3: sN13,
      n4to7: sN47,
      n8to10Red: sN810,
      colours: sCol,
    },
    photoMap: VOCAB_PHOTO_MAP,
    vocab: STARTER_VOCAB,
    collocations: COLLOCATIONS_DATA,
    train: TRAIN_SENTENCES,
    colSets: COLLOCATION_QUIZ_SETS,
    grSets: GRAMMAR_QUIZ_SETS,
    unit1: {
      sheets: {
        stationery: u1Stat,
        bagsBooks: u1Bags,
        roomParts: u1Room,
        furniture: u1Furn,
      },
      photoMap: UNIT1_PHOTO_MAP,
      vocab: UNIT1_VOCAB,
      collocations: UNIT1_COLLOCATIONS,
      train: UNIT1_TRAIN_SENTENCES,
      colSets: UNIT1_COLLOCATION_QUIZ_SETS,
      grSets: UNIT1_GRAMMAR_QUIZ_SETS,
    },
    unit2: {
      sheets: {
        toys1: u2Toys,
        vehicles: u2Veh,
        play: u2Play,
        desc: u2Desc,
      },
      singlePhotos: {
        small: u2Small,
      },
      photoMap: UNIT2_PHOTO_MAP,
      vocab: UNIT2_VOCAB,
      collocations: UNIT2_COLLOCATIONS,
      train: UNIT2_TRAIN_SENTENCES,
      colSets: UNIT2_COLLOCATION_QUIZ_SETS,
      grSets: UNIT2_GRAMMAR_QUIZ_SETS,
    },
    unit3: {
      sheets: {
        limbs: u3Limbs,
        faceHand: u3FaceHand,
        feetMouth: u3FeetMouth,
        bodyAct: u3BodyAct,
      },
      singlePhotos: {
        arm: u3Arm,
      },
      photoMap: UNIT3_PHOTO_MAP,
      vocab: UNIT3_VOCAB,
      collocations: UNIT3_COLLOCATIONS,
      train: UNIT3_TRAIN_SENTENCES,
      colSets: UNIT3_COLLOCATION_QUIZ_SETS,
      grSets: UNIT3_GRAMMAR_QUIZ_SETS,
    },
    unit4: {
      sheets: {
        schoolHome: u4SchoolHome,
        profs1: u4Profs1,
        profs2: u4Profs2,
        familyAdj: u4FamilyAdj,
      },
      singlePhotos: {
        brave: u4Brave,
      },
      photoMap: UNIT4_PHOTO_MAP,
      vocab: UNIT4_VOCAB,
      collocations: UNIT4_COLLOCATIONS,
      train: UNIT4_TRAIN_SENTENCES,
      colSets: UNIT4_COLLOCATION_QUIZ_SETS,
      grSets: UNIT4_GRAMMAR_QUIZ_SETS,
    },
    unit5: {
      sheets: {
        playground: u5Playground,
        summer: u5Summer,
        parkPlay: u5ParkPlay,
        preps: u5Preps,
      },
      photoMap: UNIT5_PHOTO_MAP,
      vocab: UNIT5_VOCAB,
      collocations: UNIT5_COLLOCATIONS,
      train: UNIT5_TRAIN_SENTENCES,
      colSets: UNIT5_COLLOCATION_QUIZ_SETS,
      grSets: UNIT5_GRAMMAR_QUIZ_SETS,
    },
    unit6: {
      sheets: {
        parents: u6Parents,
        relatives: u6Relatives,
        objects: u6Objects,
        actions: u6Actions,
      },
      photoMap: UNIT6_PHOTO_MAP,
      vocab: UNIT6_VOCAB,
      collocations: UNIT6_COLLOCATIONS,
      train: UNIT6_TRAIN_SENTENCES,
      colSets: UNIT6_COLLOCATION_QUIZ_SETS,
      grSets: UNIT6_GRAMMAR_QUIZ_SETS,
    },
    unit7: {
      sheets: {
        basics: u7Basics,
        outerwear: u7Outerwear,
        setsColour: u7SetsColour,
        actions: u7Actions,
      },
      photoMap: UNIT7_PHOTO_MAP,
      vocab: UNIT7_VOCAB,
      collocations: UNIT7_COLLOCATIONS,
      train: UNIT7_TRAIN_SENTENCES,
      colSets: UNIT7_COLLOCATION_QUIZ_SETS,
      grSets: UNIT7_GRAMMAR_QUIZ_SETS,
    },
    unit8: {
      sheets: {
        homes: u8Homes,
        rooms: u8Rooms,
        levels: u8Levels,
        extra: u8Extra,
      },
      photoMap: UNIT8_PHOTO_MAP,
      vocab: UNIT8_VOCAB,
      collocations: UNIT8_COLLOCATIONS,
      train: UNIT8_TRAIN_SENTENCES,
      colSets: UNIT8_COLLOCATION_QUIZ_SETS,
      grSets: UNIT8_GRAMMAR_QUIZ_SETS,
    },
    unit9: {
      sheets: {
        lunch: u9Lunch,
        fruitsA: u9FruitsA,
        fruitsB: u9FruitsB,
        extra: u9Extra,
      },
      photoMap: UNIT9_PHOTO_MAP,
      vocab: UNIT9_VOCAB,
      collocations: UNIT9_COLLOCATIONS,
      train: UNIT9_TRAIN_SENTENCES,
      colSets: UNIT9_COLLOCATION_QUIZ_SETS,
      grSets: UNIT9_GRAMMAR_QUIZ_SETS,
    },
    unit10: {
      sheets: {
        hairA: u10HairA,
        hairB: u10HairB,
        shapes: u10Shapes,
        extra: u10Extra,
      },
      photoMap: UNIT10_PHOTO_MAP,
      vocab: UNIT10_VOCAB,
      collocations: UNIT10_COLLOCATIONS,
      train: UNIT10_TRAIN_SENTENCES,
      colSets: UNIT10_COLLOCATION_QUIZ_SETS,
      grSets: UNIT10_GRAMMAR_QUIZ_SETS,
    },
    unit11: {
      sheets: {
        animalsA: u11AnimalsA,
        animalsB: u11AnimalsB,
        adj: u11Adj,
        zoo: u11Zoo,
      },
      photoMap: UNIT11_PHOTO_MAP,
      vocab: UNIT11_VOCAB,
      collocations: UNIT11_COLLOCATIONS,
      train: UNIT11_TRAIN_SENTENCES,
      colSets: UNIT11_COLLOCATION_QUIZ_SETS,
      grSets: UNIT11_GRAMMAR_QUIZ_SETS,
    },
    unit12: {
      sheets: {
        foodA: u12FoodA,
        drinksA: u12DrinksA,
        drinksB: u12DrinksB,
        feelings: u12Feelings,
      },
      photoMap: UNIT12_PHOTO_MAP,
      vocab: UNIT12_VOCAB,
      collocations: UNIT12_COLLOCATIONS,
      train: UNIT12_TRAIN_SENTENCES,
      colSets: UNIT12_COLLOCATION_QUIZ_SETS,
      grSets: UNIT12_GRAMMAR_QUIZ_SETS,
    },
    unit13: {
      sheets: {
        furniture: u13Furniture,
        bedding: u13Bedding,
      },
      photoMap: UNIT13_PHOTO_MAP,
      vocab: UNIT13_VOCAB,
      collocations: UNIT13_COLLOCATIONS,
      train: UNIT13_TRAIN_SENTENCES,
      colSets: UNIT13_COLLOCATION_QUIZ_SETS,
      grSets: UNIT13_GRAMMAR_QUIZ_SETS,
    },
    unit14: {
      sheets: {
        actions1: u14Actions1,
        actions2: u14Actions2,
        actions3: u14Actions3,
        extra: u14Extra,
      },
      photoMap: UNIT14_PHOTO_MAP,
      vocab: UNIT14_VOCAB,
      collocations: UNIT14_COLLOCATIONS,
      train: UNIT14_TRAIN_SENTENCES,
      colSets: UNIT14_COLLOCATION_QUIZ_SETS,
      grSets: UNIT14_GRAMMAR_QUIZ_SETS,
    },
    unit15: {
      sheets: {
        beach1: u15Beach1,
        beach2: u15Beach2,
        beach3: u15Beach3,
        beach4: u15Beach4,
      },
      photoMap: UNIT15_PHOTO_MAP,
      vocab: UNIT15_VOCAB,
      collocations: UNIT15_COLLOCATIONS,
      train: UNIT15_TRAIN_SENTENCES,
      colSets: UNIT15_COLLOCATION_QUIZ_SETS,
      grSets: UNIT15_GRAMMAR_QUIZ_SETS,
    },
  });

  const html = `<!doctype html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>TRUNG TÂM NGOẠI NGỮ S.K.G — Family & Friends 1 (Google Sites Edition)</title>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700;800&display=swap" rel="stylesheet" />
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Be Vietnam Pro',system-ui,sans-serif;background:#fff;color:#1c1917;line-height:1.45}
button{cursor:pointer;font-family:inherit}
header{background:#fff;color:#1c1917;border-bottom:1px solid #fed7aa}
.hdr-in{max-width:1240px;margin:0 auto;padding:12px 20px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px}
.brand{display:flex;align-items:center;gap:12px}
.brand img,.brand .fallback{width:64px;height:64px;object-fit:contain}
.brand h1{font-size:18px;font-weight:800;color:#c2410c;letter-spacing:.2px}
.brand p{font-size:12px;color:#57534e;font-weight:600}
.brand .sub{font-size:12px;color:#ea580c;font-weight:800;letter-spacing:.3px;margin-top:2px}
.hud{display:flex;flex-wrap:wrap;gap:10px;align-items:center;font-size:13px;font-weight:700}
.stat-txt{text-align:right;line-height:1.35}
.stat-txt b{color:#ea580c}
.band{background:#fffaf4;border-top:1px solid #ffedd5}
.band-in{max-width:1240px;margin:0 auto;padding:12px 20px}
.btn{border:none;border-radius:12px;padding:9px 16px;font-weight:800;font-size:13px}
.btn-white{background:#fff;color:#c2410c;border:1px solid #fdba74}
.btn-orange{background:#ea580c;color:#fff}
.btn-dark{background:#1c1917;color:#fff}
.btn-green{background:#16a34a;color:#fff}
main{max-width:1240px;margin:0 auto;padding:18px 20px}
.unit-row{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px}
@media(max-width:1120px){.unit-row{grid-template-columns:repeat(2,1fr)}}
@media(max-width:640px){.unit-row{grid-template-columns:1fr}}
.unit-btn{padding:14px 16px;border-radius:16px;border:2px solid #fdba74;background:#fff;color:#1c1917;font-weight:800;font-size:17px;display:flex;justify-content:space-between;align-items:center;gap:12px;text-align:left}
.unit-btn small{display:block;font-size:12px;font-weight:600;color:#78716c;margin-top:3px}
.unit-btn.active{background:#c2410c;color:#fff;border-color:#9a3412;box-shadow:0 2px 6px rgba(194,65,12,.22)}
.unit-btn.active small{color:#ffedd5}
.unit-btn .u-meta{text-align:right;font-size:14px;white-space:nowrap}
.unit-btn .u-meta span{display:block;font-size:11px;font-weight:700;color:#78716c}
.unit-btn.active .u-meta{color:#fef08a}
.unit-btn.active .u-meta span{color:#ffedd5}
.tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding-top:10px;border-top:1px solid #fed7aa}
.tab{padding:8px 14px;border-radius:10px;border:1px solid #fed7aa;background:#fff;color:#292524;font-weight:800;font-size:13px;text-align:left;display:flex;justify-content:space-between;align-items:center;gap:8px}
.tab small{display:block;font-size:11px;font-weight:500;color:#78716c;margin-top:1px}
.tab.active{background:#1c1917;color:#fff;border-color:#1c1917}
.tab.active small{color:#d6d3d1}
.subtabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.grid-auto{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
@media(max-width:960px){.grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:640px){.grid{grid-template-columns:1fr}}
.flip-wrap{perspective:1000px;height:328px}
.flip-inner{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .5s;cursor:pointer}
.flip-wrap.flipped .flip-inner{transform:rotateY(180deg)}
.mem-wrap{perspective:900px;height:152px}
.mem-inner{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .5s;cursor:pointer}
.mem-wrap.open .mem-inner{transform:rotateY(180deg)}
.face{position:absolute;inset:0;backface-visibility:hidden;border-radius:18px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;border:1px solid #fed7aa;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.04)}
.face.center{justify-content:center;align-items:center;text-align:center}
.face.back{transform:rotateY(180deg);background:#ea580c;color:#fff;border:2px solid #c2410c}
.pic-stage{width:100%;flex:1;margin:12px 0;background:#fffaf5;border:1px solid #ffedd5;border-radius:14px;display:flex;align-items:center;justify-content:center;padding:8px}
.listen-btn{border:none;border-radius:999px;padding:6px 13px;background:#ea580c;color:#fff;font-size:12px;font-weight:800;display:inline-flex;align-items:center;gap:5px}
.back .listen-btn{background:#fff;color:#c2410c}
.mem-face-front{background:#ea580c;color:#fff;border:4px solid #9a3412;justify-content:center;align-items:center;font-weight:800;font-size:24px}
.mem-face-back{transform:rotateY(180deg);background:#fff;border:4px solid #ea580c;justify-content:center;align-items:center;text-align:center}
.mem-face-back.matched{background:#ecfdf5;border-color:#10b981}
.spk{width:34px;height:34px;border-radius:50%;border:none;background:#ea580c;color:#fff;display:inline-flex;align-items:center;justify-content:center}
.back .spk{background:#fff;color:#c2410c}
.match-cols{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}
@media(max-width:860px){.match-cols,.tabs{grid-template-columns:1fr}}
.m-left{background:#16a34a;color:#fff;padding:12px 14px;border-radius:12px;margin-bottom:8px;font-weight:800;font-size:17px;display:flex;justify-content:space-between;align-items:center;cursor:pointer}
.m-left.sel{background:#15803d;outline:4px solid #fde047}
.m-right{width:100%;background:#f97316;color:#fff;border:2px solid #ea580c;padding:12px 14px;border-radius:12px;margin-bottom:8px;font-weight:800;font-size:17px}
.done{opacity:.4!important;pointer-events:none}
.mid-box{background:#fef08a;border:4px solid #eab308;border-radius:20px;padding:20px;text-align:center;min-height:280px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}
.card{background:#fff;border:2px solid #fdba74;border-radius:20px;padding:18px;margin-bottom:14px}
.quiz-opts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
@media(max-width:640px){.quiz-opts{grid-template-columns:1fr}}
.opt{padding:14px;border-radius:14px;border:2px solid #fdba74;background:#fff7ed;color:#1c1917;font-weight:800;text-align:left;font-size:15px}
.opt.ok{background:#16a34a;color:#fff;border-color:#15803d}
.shake{animation:sh .4s ease-in-out;border-color:#dc2626!important}
@keyframes sh{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@keyframes smoke{0%{opacity:.9;transform:translate(0,0) scale(.5)}100%{opacity:0;transform:translate(-34px,-48px) scale(1.7)}}
.smoke{position:absolute;top:-22px;left:22px;width:24px;height:24px;border-radius:50%;background:#d6d3d1;animation:smoke 1.2s ease-out infinite}
.train-row{display:flex;align-items:flex-end;gap:10px;overflow-x:auto;padding:42px 6px 14px}
.car{min-width:110px;height:68px;border-radius:14px;border:4px dashed #fb923c;background:#fff7ed;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:17px;color:#9a3412;cursor:pointer;position:relative;margin-bottom:12px}
.car.filled{border-style:solid;background:#ea580c;border-color:#9a3412;color:#fff}
.car.ok{border-style:solid;background:#16a34a;border-color:#15803d;color:#fff}
.wheel{position:absolute;bottom:-14px;width:22px;height:22px;border-radius:50%;background:#1c1917;border:3px solid #fb923c}
.fb{margin-top:12px;padding:12px 14px;border-radius:12px;font-weight:700;font-size:14px}
.fb.ok{background:#ecfdf5;border:2px solid #10b981;color:#064e3b}
.fb.bad{background:#fef2f2;border:2px solid #dc2626;color:#7f1d1d}
.modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px;z-index:50}
.modal{background:#fff;border:4px solid #ea580c;border-radius:20px;padding:22px;max-width:740px;width:100%;max-height:90vh;overflow:auto}
table{width:100%;border-collapse:collapse;margin-top:10px;font-size:13px}
th,td{border:1px solid #fed7aa;padding:8px;text-align:left}
th{background:#1c1917;color:#fff}
mark{background:#fde68a;padding:1px 4px;border-radius:4px}
#fw{position:fixed;inset:0;pointer-events:none;z-index:99}
@media print{body *{visibility:hidden}#rep,#rep *{visibility:visible}#rep{position:fixed;inset:0;border:none!important}.noprint{display:none!important}}
</style>
</head>
<body>
<canvas id="fw"></canvas>
<div id="app"></div>
<script>
const DATA = ${payload};
const SPK = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
const ENGINE = '<svg width="112" height="80" viewBox="0 0 132 96"><rect x="20" y="14" width="22" height="32" rx="4" fill="#9a3412"/><rect x="14" y="8" width="34" height="10" rx="4" fill="#ea580c"/><rect x="12" y="42" width="110" height="36" rx="10" fill="#ea580c"/><rect x="74" y="18" width="44" height="34" rx="6" fill="#c2410c"/><rect x="82" y="25" width="28" height="20" rx="4" fill="#fef3c7"/><rect x="4" y="68" width="126" height="10" rx="4" fill="#7c2d12"/><circle cx="34" cy="82" r="13" fill="#1c1917"/><circle cx="70" cy="82" r="13" fill="#1c1917"/><circle cx="104" cy="82" r="13" fill="#1c1917"/></svg>';
const PRAISE = ['Well done!','WOW!','SO GOOD!','NICE JOB!','AWESOME!','LOVE IT!','GOOD JOB!'];
let pIdx=0, actx=null;
function audioCtx(){if(!actx){const AC=window.AudioContext||window.webkitAudioContext;if(AC)actx=new AC();}if(actx&&actx.state==='suspended')actx.resume();return actx;}
function tone(f,d,type='triangle',v=0.09,dl=0){const c=audioCtx();if(!c)return;const t=c.currentTime+dl,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0.001,t);g.gain.exponentialRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(0.001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02);}
function speak(txt,rate=0.92,cancel=true){if(!('speechSynthesis'in window))return;if(cancel)speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang='en-GB';u.rate=rate;speechSynthesis.speak(u);}
function praiseFx(){const w=PRAISE[pIdx++%PRAISE.length];tone(523,.12,'triangle',.09,0);tone(659,.12,'triangle',.09,.08);tone(784,.16,'triangle',.1,.16);speak(w,1,false);return w;}
function wrongFx(){tone(330,.28,'triangle',.08,0);tone(190,.28,'triangle',.08,.12);speak('Oooop... Try again!',.96,false);}
function popFx(){const c=audioCtx();if(!c)return;const t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(520,t);o.frequency.exponentialRampToValueAtTime(95,t+.085);g.gain.setValueAtTime(.26,t);g.gain.exponentialRampToValueAtTime(.001,t+.095);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.1);const n=Math.floor(c.sampleRate*.05),buf=c.createBuffer(1,n,c.sampleRate),ch=buf.getChannelData(0);for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*(1-i/n);const ns=c.createBufferSource();ns.buffer=buf;const fl=c.createBiquadFilter();fl.type='bandpass';fl.frequency.value=1600;const ng=c.createGain();ng.gain.setValueAtTime(.2,t);ng.gain.exponentialRampToValueAtTime(.001,t+.05);ns.connect(fl);fl.connect(ng);ng.connect(c.destination);ns.start(t);ns.stop(t+.055);}
function whistleFx(s){tone(587,.28,'triangle',.06,0);tone(740,.28,'triangle',.06,0);tone(880,.4,'triangle',.06,.34);setTimeout(()=>speak(s,0.92,true),780);}
function shuffle(a){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
function fireworks(){const cv=document.getElementById('fw'),cx=cv.getContext('2d');cv.width=innerWidth;cv.height=innerHeight;const ps=[];const cols=['#ea580c','#facc15','#16a34a','#2563eb','#ec4899'];const burst=()=>{const x=cv.width*(.2+Math.random()*.6),y=cv.height*(.18+Math.random()*.35);for(let i=0;i<36;i++){const a=Math.PI*2*i/36,s=2+Math.random()*5;ps.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,al:1,c:cols[i%cols.length]});}};burst();const iv=setInterval(burst,480);let stop=false;setTimeout(()=>{stop=true;clearInterval(iv);cx.clearRect(0,0,cv.width,cv.height);},2800);(function loop(){if(stop)return;cx.clearRect(0,0,cv.width,cv.height);ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.08;p.al-=.018;cx.globalAlpha=Math.max(0,p.al);cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,3,0,7);cx.fill();});cx.globalAlpha=1;requestAnimationFrame(loop);})();}
const S=JSON.parse(localStorage.getItem('skg_gs_v2')||'null')||{student:null,score:0,wrong:0,streak:0,bestStreak:0,records:{}};
function save(){localStorage.setItem('skg_gs_v2',JSON.stringify(S));}
let unit='starter',tab='vocab',sub='learn',vGame='match',showReport=false,selWord=null,mLeft=[],mRight=[],mDone=[],mFb=null,mPage=0,tStart=Date.now();
let bQueue=[],bTarget=null,bHearts=3,bPopped=0,bStatus='idle',bHint=false,bFb=null,bBalloons=[],bConf=[],bRaf=0,bLock=false;
let qSet=0,qList=[],qIdx=0,qSel=null,qFb=null,qDone=false;
let trIdx=0,trBank=[],trCars=[],trOk=false,trDrag=null;
let memDeck=[],memOpen=[],memDone=[],memMoves=0;
function curVocab(){return unit==='unit15'?DATA.unit15.vocab:unit==='unit14'?DATA.unit14.vocab:unit==='unit13'?DATA.unit13.vocab:unit==='unit12'?DATA.unit12.vocab:unit==='unit11'?DATA.unit11.vocab:unit==='unit10'?DATA.unit10.vocab:unit==='unit9'?DATA.unit9.vocab:unit==='unit8'?DATA.unit8.vocab:unit==='unit7'?DATA.unit7.vocab:unit==='unit6'?DATA.unit6.vocab:unit==='unit5'?DATA.unit5.vocab:unit==='unit4'?DATA.unit4.vocab:unit==='unit3'?DATA.unit3.vocab:unit==='unit2'?DATA.unit2.vocab:unit==='unit1'?DATA.unit1.vocab:DATA.vocab;}
function curCols(){return unit==='unit15'?DATA.unit15.collocations:unit==='unit14'?DATA.unit14.collocations:unit==='unit13'?DATA.unit13.collocations:unit==='unit12'?DATA.unit12.collocations:unit==='unit11'?DATA.unit11.collocations:unit==='unit10'?DATA.unit10.collocations:unit==='unit9'?DATA.unit9.collocations:unit==='unit8'?DATA.unit8.collocations:unit==='unit7'?DATA.unit7.collocations:unit==='unit6'?DATA.unit6.collocations:unit==='unit5'?DATA.unit5.collocations:unit==='unit4'?DATA.unit4.collocations:unit==='unit3'?DATA.unit3.collocations:unit==='unit2'?DATA.unit2.collocations:unit==='unit1'?DATA.unit1.collocations:DATA.collocations;}
function curTrain(){return unit==='unit15'?DATA.unit15.train:unit==='unit14'?DATA.unit14.train:unit==='unit13'?DATA.unit13.train:unit==='unit12'?DATA.unit12.train:unit==='unit11'?DATA.unit11.train:unit==='unit10'?DATA.unit10.train:unit==='unit9'?DATA.unit9.train:unit==='unit8'?DATA.unit8.train:unit==='unit7'?DATA.unit7.train:unit==='unit6'?DATA.unit6.train:unit==='unit5'?DATA.unit5.train:unit==='unit4'?DATA.unit4.train:unit==='unit3'?DATA.unit3.train:unit==='unit2'?DATA.unit2.train:unit==='unit1'?DATA.unit1.train:DATA.train;}
function curColSets(){return unit==='unit15'?DATA.unit15.colSets:unit==='unit14'?DATA.unit14.colSets:unit==='unit13'?DATA.unit13.colSets:unit==='unit12'?DATA.unit12.colSets:unit==='unit11'?DATA.unit11.colSets:unit==='unit10'?DATA.unit10.colSets:unit==='unit9'?DATA.unit9.colSets:unit==='unit8'?DATA.unit8.colSets:unit==='unit7'?DATA.unit7.colSets:unit==='unit6'?DATA.unit6.colSets:unit==='unit5'?DATA.unit5.colSets:unit==='unit4'?DATA.unit4.colSets:unit==='unit3'?DATA.unit3.colSets:unit==='unit2'?DATA.unit2.colSets:unit==='unit1'?DATA.unit1.colSets:DATA.colSets;}
function curGrSets(){return unit==='unit15'?DATA.unit15.grSets:unit==='unit14'?DATA.unit14.grSets:unit==='unit13'?DATA.unit13.grSets:unit==='unit12'?DATA.unit12.grSets:unit==='unit11'?DATA.unit11.grSets:unit==='unit10'?DATA.unit10.grSets:unit==='unit9'?DATA.unit9.grSets:unit==='unit8'?DATA.unit8.grSets:unit==='unit7'?DATA.unit7.grSets:unit==='unit6'?DATA.unit6.grSets:unit==='unit5'?DATA.unit5.grSets:unit==='unit4'?DATA.unit4.grSets:unit==='unit3'?DATA.unit3.grSets:unit==='unit2'?DATA.unit2.grSets:unit==='unit1'?DATA.unit1.grSets:DATA.grSets;}
function curUnitName(){return unit==='unit15'?'Unit 15':unit==='unit14'?'Unit 14':unit==='unit13'?'Unit 13':unit==='unit12'?'Unit 12':unit==='unit11'?'Unit 11':unit==='unit10'?'Unit 10':unit==='unit9'?'Unit 9':unit==='unit8'?'Unit 8':unit==='unit7'?'Unit 7':unit==='unit6'?'Unit 6':unit==='unit5'?'Unit 5':unit==='unit4'?'Unit 4':unit==='unit3'?'Unit 3':unit==='unit2'?'Unit 2':unit==='unit1'?'Unit 1':'Starter';}
function taskSec(s){return curUnitName()+' · '+s;}
function taskId(id){return unit+'-'+id;}
function unitStats(u){const recs=Object.values(S.records).filter(r=>u==='unit15'?r.id.startsWith('unit15-'):u==='unit14'?r.id.startsWith('unit14-'):u==='unit13'?r.id.startsWith('unit13-'):u==='unit12'?r.id.startsWith('unit12-'):u==='unit11'?r.id.startsWith('unit11-'):u==='unit10'?r.id.startsWith('unit10-'):u==='unit9'?r.id.startsWith('unit9-'):u==='unit8'?r.id.startsWith('unit8-'):u==='unit7'?r.id.startsWith('unit7-'):u==='unit6'?r.id.startsWith('unit6-'):u==='unit5'?r.id.startsWith('unit5-'):u==='unit4'?r.id.startsWith('unit4-'):u==='unit3'?r.id.startsWith('unit3-'):u==='unit2'?r.id.startsWith('unit2-'):u==='unit1'?r.id.startsWith('unit1-'):(r.id.startsWith('starter-')||(!r.id.startsWith('unit1-')&&!r.id.startsWith('unit2-')&&!r.id.startsWith('unit3-')&&!r.id.startsWith('unit4-')&&!r.id.startsWith('unit5-')&&!r.id.startsWith('unit6-')&&!r.id.startsWith('unit7-')&&!r.id.startsWith('unit8-')&&!r.id.startsWith('unit9-')&&!r.id.startsWith('unit10-')&&!r.id.startsWith('unit11-')&&!r.id.startsWith('unit12-')&&!r.id.startsWith('unit13-')&&!r.id.startsWith('unit14-')&&!r.id.startsWith('unit15-'))));return{pts:recs.reduce((a,r)=>a+r.score,0),done:recs.filter(r=>r.done).length};}
function switchUnit(u){if(u===unit)return;unit=u;if(bRaf){cancelAnimationFrame(bRaf);bRaf=0;}bStatus='idle';bTarget=null;bFb=null;bHint=false;mPage=0;qList=[];qDone=false;qSel=null;qFb=null;qSet=0;initMatch();initTrain(0);initMem();if(sub==='practice'&&tab!=='vocab')initQuiz(tab,0);render();}
function rec(id,sec,title){if(!S.records[id])S.records[id]={id,sec,title,done:false,score:0,wrong:0,bestStreak:0};return S.records[id];}
function ok(id,sec,title,fast){S.score+=10+(fast?5:0);S.streak++;S.bestStreak=Math.max(S.bestStreak,S.streak);const r=rec(id,sec,title);r.score+=10+(fast?5:0);r.bestStreak=Math.max(r.bestStreak,S.streak);save();return praiseFx();}
function bad(id,sec,title){S.wrong++;S.streak=0;const r=rec(id,sec,title);r.wrong++;save();wrongFx();}
function doneTask(id,sec,title){const r=rec(id,sec,title);r.done=true;save();fireworks();showReport=true;render();}
function initMatch(pg){const v=curVocab();if(typeof pg==='number')mPage=pg;const pool=v.length>10?(mPage===0?v.slice(0,10):v.slice(10,20)):v;mLeft=shuffle(pool);mRight=shuffle(pool);selWord=null;mDone=[];mFb=null;tStart=Date.now();}
const B_PAL=[{f:'#fda4af',s:'#e11d48'},{f:'#93c5fd',s:'#2563eb'},{f:'#86efac',s:'#16a34a'},{f:'#fde047',s:'#ca8a04'},{f:'#d8b4fe',s:'#9333ea'},{f:'#fdba74',s:'#ea580c'},{f:'#99f6e4',s:'#0d9488'},{f:'#f9a8d4',s:'#db2777'}];
function spawnWave(tw){const w=820,h=400;const ds=shuffle(curVocab().filter(v=>v.id!==tw.id)).slice(0,5);const ws=shuffle([tw,...ds]);const ps=shuffle(B_PAL);const lw=w/ws.length;bBalloons=ws.map((wd,i)=>{const bx=Math.max(66,Math.min(w-66,lw*i+lw/2));return{wd,x:bx,bx,y:h+70+i*48+Math.random()*36,rx:56,ry:66,vy:.68+Math.random()*.42,ph:Math.random()*6.28,f:ps[i%ps.length].f,s:ps[i%ps.length].s,pop:false};});}
function startBalloon(){bQueue=shuffle(curVocab()).slice(0,10);bTarget=bQueue[0];bHearts=3;bPopped=0;bStatus='playing';bHint=false;bFb=null;bConf=[];bLock=false;tStart=Date.now();spawnWave(bTarget);render();setTimeout(()=>speak(bTarget.word,.9),180);}
function initTrain(i){const list=curTrain();trIdx=i%list.length;const s=list[trIdx];trBank=shuffle(s.tokens.map((t,k)=>({id:k+'-'+t,text:t})));trCars=Array(s.tokens.length).fill(null);trOk=false;tStart=Date.now();}
function initMem(){const p=shuffle(curVocab()).slice(0,6);const d=[];p.forEach(w=>{d.push({u:w.id+'p',w,k:'p'});d.push({u:w.id+'w',w,k:'w'});});memDeck=shuffle(d);memOpen=[];memDone=[];memMoves=0;}
function initQuiz(kind,idx){qSet=idx;const src=(kind==='col'?curColSets():curGrSets())[idx].questions;qList=shuffle(src).map(q=>({...q,options:shuffle(q.options)}));qIdx=0;qSel=null;qFb=null;qDone=false;tStart=Date.now();}
initMatch(0);initTrain(0);initMem();
const NUM_PAL={'1':['#fef2f2','#fca5a5','#dc2626','#ef4444'],'2':['#fff7ed','#fdba74','#ea580c','#f97316'],'3':['#fefce8','#fde047','#ca8a04','#eab308'],'4':['#f0fdf4','#86efac','#16a34a','#22c55e'],'5':['#eff6ff','#93c5fd','#2563eb','#3b82f6'],'6':['#faf5ff','#d8b4fe','#9333ea','#a855f7'],'7':['#fdf2f8','#f9a8d4','#db2777','#ec4899'],'8':['#ecfeff','#67e8f9','#0891b2','#06b6d4'],'9':['#fffbeb','#fcd34d','#d97706','#f59e0b'],'10':['#eef2ff','#a5b4fc','#4f46e5','#6366f1'],'11':['#fef2f2','#fca5a5','#b91c1c','#ef4444'],'12':['#fff7ed','#fdba74','#c2410c','#f97316'],'13':['#fefce8','#fde047','#a16207','#eab308'],'14':['#f0fdf4','#86efac','#15803d','#22c55e'],'15':['#eff6ff','#93c5fd','#1d4ed8','#3b82f6'],'16':['#faf5ff','#d8b4fe','#7e22ce','#a855f7'],'17':['#fdf2f8','#f9a8d4','#be185d','#ec4899'],'18':['#ecfeff','#67e8f9','#0e7490','#06b6d4'],'19':['#fffbeb','#fcd34d','#b45309','#f59e0b'],'20':['#eef2ff','#a5b4fc','#4338ca','#6366f1']};
function picHtml(w,h){h=h||104;if(w.visualType==='number'){const p=NUM_PAL[w.visualValue]||NUM_PAL['1'];const cnt=parseInt(w.visualValue,10)||0;const is2=cnt>=10;const fz=Math.round(h*(is2?0.38:0.52));const ds=is2?6:7;let dots='';for(let i=0;i<cnt;i++)dots+='<span style="width:'+ds+'px;height:'+ds+'px;border-radius:50%;background:'+p[3]+';display:inline-block"></span>';return '<div style="width:'+h+'px;height:'+h+'px;margin:0 auto;border-radius:14px;background:'+p[0]+';border:2px solid '+p[1]+';display:flex;flex-direction:column;align-items:center;justify-content:center;padding:6px"><div style="font-size:'+fz+'px;font-weight:800;line-height:1;color:'+p[2]+'">'+w.visualValue+'</div><div style="display:flex;flex-wrap:wrap;justify-content:center;gap:3px;margin-top:5px;max-width:92%">'+dots+'</div></div>';}const single=(DATA.unit2.singlePhotos&&DATA.unit2.singlePhotos[w.word])||(DATA.unit3.singlePhotos&&DATA.unit3.singlePhotos[w.word])||(DATA.unit4.singlePhotos&&DATA.unit4.singlePhotos[w.word]);if(single){return '<div style="width:'+h+'px;height:'+h+'px;margin:0 auto;border-radius:12px;overflow:hidden;position:relative;border:2px solid #fed7aa;background:#fff"><img src="'+single+'" style="width:100%;height:100%;object-fit:cover"/></div>';}const u15m=w.id>=1501&&w.id<=1515&&DATA.unit15.photoMap[w.word];const u14m=w.id>=1401&&w.id<=1415&&DATA.unit14.photoMap[w.word];const u13m=w.id>=1301&&w.id<=1317&&DATA.unit13.photoMap[w.word];const u12m=w.id>=1201&&w.id<=1215&&DATA.unit12.photoMap[w.word];const u11m=w.id>=1101&&w.id<=1115&&DATA.unit11.photoMap[w.word];const u10m=w.id>=1001&&w.id<=1015&&DATA.unit10.photoMap[w.word];const m=u15m||u14m||u13m||u12m||u11m||u10m||DATA.photoMap[w.word]||DATA.unit1.photoMap[w.word]||DATA.unit2.photoMap[w.word]||DATA.unit3.photoMap[w.word]||DATA.unit4.photoMap[w.word]||DATA.unit5.photoMap[w.word]||DATA.unit6.photoMap[w.word]||DATA.unit7.photoMap[w.word]||DATA.unit8.photoMap[w.word]||DATA.unit9.photoMap[w.word]||DATA.unit10.photoMap[w.word]||DATA.unit11.photoMap[w.word]||DATA.unit12.photoMap[w.word]||DATA.unit13.photoMap[w.word]||DATA.unit14.photoMap[w.word]||DATA.unit15.photoMap[w.word];if(!m)return '';const src=u15m?DATA.unit15.sheets[m.sheet]:u14m?DATA.unit14.sheets[m.sheet]:u13m?DATA.unit13.sheets[m.sheet]:u12m?DATA.unit12.sheets[m.sheet]:u11m?DATA.unit11.sheets[m.sheet]:u10m?DATA.unit10.sheets[m.sheet]:DATA.sheets[m.sheet]||DATA.unit1.sheets[m.sheet]||DATA.unit2.sheets[m.sheet]||DATA.unit3.sheets[m.sheet]||DATA.unit4.sheets[m.sheet]||DATA.unit5.sheets[m.sheet]||DATA.unit6.sheets[m.sheet]||DATA.unit7.sheets[m.sheet]||DATA.unit8.sheets[m.sheet]||DATA.unit9.sheets[m.sheet]||DATA.unit10.sheets[m.sheet]||DATA.unit11.sheets[m.sheet]||DATA.unit12.sheets[m.sheet]||DATA.unit13.sheets[m.sheet]||DATA.unit14.sheets[m.sheet]||DATA.unit15.sheets[m.sheet];if(!src)return '';const pos={tl:'left:0;top:0',tr:'right:0;top:0',bl:'left:0;bottom:0',br:'right:0;bottom:0'}[m.quad];return '<div style="width:'+h+'px;height:'+h+'px;margin:0 auto;border-radius:12px;overflow:hidden;position:relative;border:2px solid #fed7aa;background:#fff"><img src="'+src+'" style="position:absolute;width:206%;height:206%;max-width:none;object-fit:cover;'+pos+'"/></div>';}
function exportPng(){const cv=document.createElement('canvas');const rows=Object.values(S.records);cv.width=1000;cv.height=360+Math.max(rows.length,1)*38;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);c.fillStyle='#c2410c';c.fillRect(0,0,cv.width,140);const drawText=()=>{c.fillStyle='#fff';c.font='800 28px Arial';c.fillText(DATA.brand.centerName,150,56);c.font='600 16px Arial';c.fillText(DATA.brand.address+' | Hotline: '+DATA.brand.hotline,150,88);c.fillStyle='#fef08a';c.font='700 18px Arial';c.fillText('FAMILY & FRIENDS 1 — RESULT REPORT',150,118);c.fillStyle='#1c1917';c.font='700 18px Arial';c.fillText('Student: '+(S.student?S.student.name:'Guest')+'   |   Class: '+(S.student?S.student.className:'-'),28,180);c.fillText('Total Score: '+S.score+' pts   |   Wrong: '+S.wrong+'   |   Best Streak: '+S.bestStreak,28,210);let y=250;rows.forEach(r=>{c.fillStyle=r.done?'#15803d':'#c2410c';c.font='700 14px Arial';c.fillText((r.done?'DONE  ':'TODO  ')+r.sec+' - '+r.title+'  |  '+r.score+' pts  |  Wrong: '+r.wrong,28,y);y+=34;});const a=document.createElement('a');a.download='SKG_Report.png';a.href=cv.toDataURL('image/png');a.click();};if(DATA.logo){const im=new Image();im.onload=()=>{c.fillStyle='#fff';c.fillRect(24,20,100,100);c.drawImage(im,28,24,92,92);drawText();};im.onerror=drawText;im.src=DATA.logo;}else{drawText();}}
function render(){
  const root=document.getElementById('app');
  if(!S.student){
    root.innerHTML='<div style="max-width:440px;margin:60px auto;background:#fff;border:4px solid #ea580c;border-radius:24px;padding:28px;text-align:center">'+(DATA.logo?'<img src="'+DATA.logo+'" style="width:110px;height:110px;object-fit:contain;margin-bottom:8px"/>':'')+'<h1 style="color:#c2410c;font-size:22px;font-weight:800">'+DATA.brand.centerName+'</h1><p style="font-size:13px;color:#57534e;margin:4px 0 18px">'+DATA.brand.address+' · Hotline '+DATA.brand.hotline+'</p><input id="nm" placeholder="Student Full Name" style="width:100%;padding:12px;border:2px solid #fdba74;border-radius:12px;margin-bottom:10px;font-size:15px"/><input id="cl" placeholder="Class (e.g. FF1 Starter A)" style="width:100%;padding:12px;border:2px solid #fdba74;border-radius:12px;margin-bottom:16px;font-size:15px"/><button class="btn btn-orange" style="width:100%;padding:14px" id="go">START LEARNING</button></div>';
    document.getElementById('go').onclick=()=>{const n=document.getElementById('nm').value.trim(),cl=document.getElementById('cl').value.trim();if(!n||!cl)return;S.student={name:n,className:cl};save();render();};return;
  }
  const vocab=curVocab(),cols=curCols(),trains=curTrain();
  let body='';
  if(tab==='vocab'){
    body+='<div class="subtabs"><button class="btn '+(sub==='learn'?'btn-orange':'btn-white')+'" onclick="sub=\\'learn\\';render()">1. Let’s Learn ('+vocab.length+' Words)</button><button class="btn '+(sub==='practice'?'btn-orange':'btn-white')+'" onclick="sub=\\'practice\\';render()">2. Let’s Practice (4 Games)</button></div>';
    if(sub==='learn'){
      const pLabel=p=>({'excl.':'Exclamation (Thán từ)','adj.':'Adjective (Tính từ)','phrase':'Phrase (Cụm từ)','n.':'Noun (Danh từ)','v.':'Verb (Động từ)','num.':'Number (Số đếm)','adj./n.':'Colour (Màu sắc)','prep.':'Preposition (Giới từ)','n./v.':'Noun / Verb (Danh/Động từ)','phr. v.':'Phrasal Verb (Cụm động từ)','adv.':'Adverb (Trạng từ)','adv./adj.':'Adverb / Adjective (Trạng/Tính từ)'}[p]||p);
      body+='<div class="grid">'+vocab.map((w,idx)=>{const num=String(idx+1).padStart(2,'0');const ew=w.word.replace(/'/g,"\\\\'");const ee=w.example.replace(/'/g,"\\\\'");return '<div class="flip-wrap" onclick="this.classList.toggle(\\'flipped\\');speak(\\''+ew+'\\')"><div class="flip-inner"><div class="face"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span style="font-size:13px;font-weight:800;color:#c2410c">#'+num+' · '+pLabel(w.pos)+'</span><button class="listen-btn" onclick="event.stopPropagation();speak(\\''+ew+'\\')">'+SPK+' Listen</button></div><div class="pic-stage">'+picHtml(w,144)+'</div><div style="text-align:center"><div style="font-size:26px;font-weight:800;color:#1c1917;line-height:1.1">'+w.word+'</div><div style="font-size:13px;font-weight:700;color:#ea580c;margin-top:2px">'+w.ipa+'</div><div style="font-size:11px;color:#78716c;margin-top:3px">Tap card to flip for meaning &amp; example</div></div></div><div class="face back"><div style="display:flex;justify-content:space-between;align-items:center"><b style="color:#ffedd5">#'+num+' · '+w.word+'</b><button class="listen-btn" onclick="event.stopPropagation();speak(\\''+ee+'\\')">'+SPK+' Listen</button></div><div style="text-align:center;margin:auto 0"><div style="font-size:22px;font-weight:800;color:#fef08a;margin-bottom:10px">'+w.meaningVi+'</div><div style="background:rgba(255,255,255,.16);padding:12px;border-radius:12px;font-weight:700;font-size:16px">'+w.example.replace(new RegExp(w.word,'ig'),m=>'<mark style="color:#431407">'+m+'</mark>')+'<div style="font-size:12px;color:#ffedd5;margin-top:6px;font-weight:500">'+w.exampleVi+'</div></div></div><div style="text-align:center;font-size:11px;color:#ffedd5;font-weight:700">Tap card to flip back</div></div></div></div>';}).join('')+'</div>';
    } else {
      body+='<div class="subtabs"><button class="btn '+(vGame==='match'?'btn-dark':'btn-white')+'" onclick="vGame=\\'match\\';initMatch(0);render()">1. Look & Match</button><button class="btn '+(vGame==='balloon'?'btn-dark':'btn-white')+'" onclick="vGame=\\'balloon\\';bStatus=\\'idle\\';render()">2. Balloon Pop</button><button class="btn '+(vGame==='train'?'btn-dark':'btn-white')+'" onclick="vGame=\\'train\\';initTrain(0);render()">3. Word Train</button><button class="btn '+(vGame==='mem'?'btn-dark':'btn-white')+'" onclick="vGame=\\'mem\\';initMem();render()">4. Memory 4×3</button></div>';
      if(vGame==='match'){
        if(vocab.length>10) body+='<div class="subtabs"><button class="btn '+(mPage===0?'btn-orange':'btn-white')+'" onclick="initMatch(0);render()">Words 1–10</button><button class="btn '+(mPage===1?'btn-orange':'btn-white')+'" onclick="initMatch(1);render()">Words 11–'+vocab.length+'</button></div>';
        if(mFb) body+='<div class="fb '+mFb.k+'">'+mFb.t+'</div>';
        body+='<div class="match-cols" style="margin-top:12px"><div>'+mLeft.map(w=>'<div class="m-left '+(mDone.includes(w.id)?'done':'')+' '+(selWord&&selWord.id===w.id?'sel':'')+'" onclick="pickL('+w.id+')"><span>'+w.word+'</span><button class="spk" onclick="event.stopPropagation();speak(\\''+w.word.replace(/'/g,"\\\\'")+'\\')">'+SPK+'</button></div>').join('')+'</div><div class="mid-box">'+(selWord?picHtml(selWord,138)+'<b style="font-size:30px">'+selWord.word+'</b><div style="font-weight:700;color:#c2410c">'+selWord.ipa+'</div><button class="spk" style="width:50px;height:50px" onclick="speak(\\''+selWord.word.replace(/'/g,"\\\\'")+'\\')">'+SPK+'</button><p>'+selWord.example+'</p>':'<b>Select a green English word</b>')+'</div><div>'+mRight.map(w=>'<button class="m-right '+(mDone.includes(w.id)?'done':'')+'" onclick="pickR('+w.id+',this)">'+w.meaningVi+'</button>').join('')+'</div></div>';
      } else if(vGame==='balloon'){
        const hearts='♥'.repeat(bHearts)+'♡'.repeat(3-bHearts);
        body+='<div class="card" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding:12px 16px"><div style="display:flex;gap:8px;align-items:center">'+(bTarget&&bStatus==='playing'?'<button class="listen-btn" style="padding:8px 15px;font-size:13px" onclick="speak(bTarget.word,.9)">'+SPK+' Listen Again</button><button class="btn btn-white" onclick="bHint=!bHint;render()">'+(bHint?'Hint: '+bTarget.meaningVi:'Show Hint')+'</button>':'<b>Listen &amp; pop the matching pastel balloon!</b>')+'</div><div style="display:flex;gap:12px;align-items:center"><span style="font-size:22px;color:#e11d48;letter-spacing:2px">'+hearts+'</span><b style="color:#ea580c">'+bPopped+'/10</b><button class="btn btn-orange" onclick="startBalloon()">'+(bStatus==='idle'?'Start Game':'Restart')+'</button></div></div>'+(bFb?'<div class="fb '+bFb.k+'" style="margin-bottom:10px">'+bFb.t+'</div>':'')+'<div id="b-wrap" style="position:relative;border-radius:20px;overflow:hidden;border:4px solid #fdba74"><canvas id="bcv" width="820" height="400" style="display:block;width:100%;height:400px;cursor:pointer"></canvas>'+(bStatus==='idle'?'<div style="position:absolute;inset:0;background:rgba(255,255,255,.72);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px"><h2 style="color:#c2410c;font-size:28px">Pastel Balloon Pop — '+curUnitName()+'</h2><p style="margin:8px 0 16px;font-weight:600">You have 3 hearts. Pop 10 balloons to win!</p><button class="btn btn-orange" style="padding:12px 26px;font-size:16px" onclick="startBalloon()">Play Balloon Pop</button></div>':bStatus==='gameover'?'<div style="position:absolute;inset:0;background:rgba(28,25,23,.6);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center"><h2 style="font-size:28px;color:#fda4af">Out of Hearts!</h2><p style="margin:8px 0 14px">Popped: '+bPopped+'/10</p><button class="btn btn-orange" onclick="startBalloon()">Try Again</button></div>':bStatus==='won'?'<div style="position:absolute;inset:0;background:rgba(6,78,59,.62);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center"><h2 style="font-size:28px;color:#fde047">YOU WIN!</h2><button class="btn btn-green" style="margin-top:12px" onclick="startBalloon()">Play Again</button></div>':'')+'</div>';
      } else if(vGame==='train'){
        const s=trains[trIdx];
        body+='<div class="card"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px"><div><small style="color:#c2410c;font-weight:800">'+curUnitName().toUpperCase()+' TRAIN '+(trIdx+1)+'/'+trains.length+'</small><h2>'+s.promptVi+'</h2></div><button class="btn btn-orange" onclick="speak(\\''+s.sentence.replace(/'/g,"\\\\'")+'\\')">Hear Sentence</button></div><div class="train-row"><div style="position:relative">'+((trOk)?'<span class="smoke"></span>':'')+ENGINE+'</div>'+trCars.map((c,i)=>'<div class="car '+(trOk?'ok':c?'filled':'')+'" ondragover="event.preventDefault()" ondrop="dropCar('+i+')" onclick="retCar('+i+')">'+(c?c.text:'Car '+(i+1))+'<span class="wheel" style="left:10px"></span><span class="wheel" style="right:10px"></span></div>').join('')+'</div><div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px">'+trBank.map(b=>'<button class="btn btn-white" draggable="true" ondragstart="trDrag=\\''+b.id+'\\'" onclick="putCar(\\''+b.id+'\\')">'+b.text+'</button>').join('')+'</div><div style="margin-top:14px;display:flex;gap:8px">'+(trOk?'<button class="btn btn-green" onclick="initTrain('+(trIdx+1)+');render()">Next Train</button>':'<button class="btn btn-orange" onclick="chkTrain()">Check Train</button><button class="btn btn-white" onclick="initTrain('+trIdx+');render()">Reset</button>')+'</div></div>';
      } else {
        body+='<div class="subtabs"><button class="btn btn-orange" onclick="initMem();render()">New 6 Pairs (Moves: '+memMoves+')</button></div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;max-width:860px;margin:auto">'+memDeck.map(m=>{const d=memDone.includes(m.w.id),o=d||memOpen.includes(m.u);return '<div class="mem-wrap '+(o?'open':'')+'" onclick="flipMem(\\''+m.u+'\\')"><div class="mem-inner"><div class="face mem-face-front">S.K.G</div><div class="face mem-face-back '+(d?'matched':'')+'">'+(m.k==='p'?picHtml(m.w):'<b style="font-size:20px;color:#c2410c">'+m.w.word+'</b><small>'+m.w.ipa+'</small>')+'</div></div></div>';}).join('')+'</div>';
      }
    }
  } else {
    const isCol=tab==='col';
    const sets=isCol?curColSets():curGrSets();
    body+='<div class="subtabs"><button class="btn '+(sub==='learn'?'btn-orange':'btn-white')+'" onclick="sub=\\'learn\\';render()">1. Let’s Learn</button><button class="btn '+(sub==='practice'?'btn-orange':'btn-white')+'" onclick="sub=\\'practice\\';initQuiz(\\''+tab+'\\',0);render()">2. Let’s Practice</button></div>';
    if(sub==='learn'){
      const grHtml=unit==='unit15'
        ?'<div class="card"><h2 style="color:#c2410c">Unit 15: Let’s play ball!! — Making Suggestions with ‘Let’s + verb’ &amp; Beach Activities</h2><p style="margin-top:8px"><b>• Suggestion:</b> Let + ’s + [base verb] + [object / complement]. (<i>Note: Let’s = Let us</i>)</p><p><b>• Dùng để:</b> Đưa ra lời gợi ý rủ cùng thực hiện hoạt động ở bãi biển (Let’s...) và sử dụng câu mệnh lệnh.</p><p style="margin-top:6px;background:#fff7ed;padding:10px;border-radius:10px;border:1px solid #fed7aa"><b>Ví dụ:</b> 1. <i>Let’s make a sandcastle on the beach!</i> · 2. <i>Let’s go in a boat and find crabs.</i> · 3. <i>Let’s put on sun cream and wear sunglasses.</i></p></div>'
        :unit==='unit14'
        ?'<div class="card"><h2 style="color:#c2410c">Unit 14: Action Boy can run! — Expressing Ability with Modal Verb ‘can’ (can / can’t + V)</h2><p style="margin-top:8px"><b>• Positive:</b> Subject + can + [base verb]. (VD: <i>Action Boy can fly and he can run.</i>)</p><p><b>• Negative:</b> Subject + can’t + [base verb]. (<i>can’t = cannot</i> · VD: <i>She can’t swim and it can’t talk.</i>)</p><p style="margin-top:6px;background:#fff7ed;padding:10px;border-radius:10px;border:1px solid #fed7aa"><b>• Question:</b> Can + subject + [base verb]? → <b>Yes, [pronoun] + can. / No, [pronoun] + can’t.</b> · <b>VD:</b> <i>Can he play football? Yes, he can.</i></p></div>'
        :unit==='unit13'
        ?'<div class="card"><h2 style="color:#c2410c">Unit 13: Tidy up! — There’s a... / There are... &amp; Numbers 11–20</h2><p style="margin-top:8px"><b>• Singular:</b> There + ’s + a/an + [singular noun] + [prepositional phrase]. (VD: <i>There’s a doll on the rug.</i>)</p><p><b>• Plural:</b> There + are + [number / plural noun] + [prepositional phrase]. (VD: <i>There are three books under the bed.</i>)</p><p style="margin-top:6px;background:#fff7ed;padding:10px;border-radius:10px;border:1px solid #fed7aa"><b>Numbers 11–20:</b> 11 eleven · 12 twelve · 13 thirteen · 14 fourteen · 15 fifteen · 16 sixteen · 17 seventeen · 18 eighteen · 19 nineteen · 20 twenty · <b>VD:</b> <i>There are twenty shoes in the cupboard.</i></p></div>'
        :unit==='unit12'
        ?'<div class="card"><h2 style="color:#c2410c">Unit 12: Dinnertime! — Food Preferences Questions (Do you like...? &amp; What do you like?)</h2><p style="margin-top:8px"><b>• Yes/No Question:</b> Do + you + like + [food item]? → <b>Short Answer:</b> Yes, I do. / No, I don’t.</p><p><b>• Wh- Question:</b> What + do + you + like? → <b>I + like + [food item].</b></p><p style="margin-top:6px;background:#fff7ed;padding:10px;border-radius:10px;border:1px solid #fed7aa"><b>Ví dụ:</b> 1. <i>Do you like carrots? Yes, I do.</i> · 2. <i>Do you like meat? No, I don’t.</i> · 3. <i>What do you like? I like yogurt and hot chocolate.</i></p></div>'
        :unit==='unit11'
        ?'<div class="card"><h2 style="color:#c2410c">Unit 11: I like monkeys! — Expressing Preferences &amp; Adjectives (I like... / I don’t like... / They’re...)</h2><p style="margin-top:8px"><b>• Preference:</b> I + like / don’t like + [plural nouns]. (VD: <i>I like monkeys because they’re funny.</i>)</p><p><b>• Description:</b> They + ’re + [adjective]. / I + ’m + [adjective]. (VD: <i>Look at the giraffes! They’re tall.</i>)</p><p style="margin-top:6px;background:#fff7ed;padding:10px;border-radius:10px;border:1px solid #fed7aa"><b>Ví dụ:</b> 1. <i>I like monkeys because they’re funny.</i> · 2. <i>I don’t like elephants; they’re big!</i> · 3. <i>Look at the giraffes! They’re tall.</i></p></div>'
        :unit==='unit10'
        ?'<div class="card"><h2 style="color:#c2410c">Unit 10: A new friend! — Describing Appearance &amp; Shapes (He’s/She’s/It’s got &amp; hasn’t got)</h2><p style="margin-top:8px"><b>• Positive:</b> He / She / It + ’s + got + [adjective + noun]. (VD: <i>She’s got long curly hair and blue eyes.</i>)</p><p><b>• Negative:</b> He / She / It + hasn’t + got + [adjective + noun]. (VD: <i>He hasn’t got straight hair.</i>)</p><p style="margin-top:6px;background:#fff7ed;padding:10px;border-radius:10px;border:1px solid #fed7aa"><b>Shapes &amp; Sides:</b> Triangle = 3 sides · Square / Rectangle / Diamond = 4 sides · Circle = 0 sides (smooth). · <b>Ví dụ:</b> <i>It’s got four sides; it’s a square.</i></p></div>'
        :unit==='unit9'
        ?'<div class="card"><h2 style="color:#c2410c">Unit 9: Lunchtime! — Expressing Food Possession (I’ve got / I haven’t got) &amp; Articles a / an</h2><p style="margin-top:8px"><b>• Positive:</b> I + ’ve + got + a/an + [food item]. (VD: <i>I’ve got a sandwich and two drinks.</i>)</p><p><b>• Negative:</b> I + haven’t + got + [food item]. (VD: <i>I haven’t got my lunch box today.</i>)</p><p style="margin-top:6px;background:#fff7ed;padding:10px;border-radius:10px;border:1px solid #fed7aa"><b>Quy tắc A / AN:</b> Dùng <b>an</b> trước nguyên âm (<i>an apple, an orange, an egg</i>). Dùng <b>a</b> trước phụ âm (<i>a sandwich, a pear, a banana</i>). · <b>Ví dụ:</b> <i>I’ve got an apple, but I haven’t got a banana.</i></p></div>'
        :unit==='unit8'
        ?'<div class="card"><h2 style="color:#c2410c">Unit 8: Where’s Grandma? — Asking about Location in the House</h2><p style="margin-top:8px"><b>• Singular:</b> Is + he/she + in + the + [room]? → <b>Yes, he/she is. / No, he/she isn’t.</b></p><p><b>• Plural:</b> Where + are + [plural names]? → <b>They’re + in + the + [room].</b></p><p><b>• Plural Yes/No:</b> Are + they + in + the + [room]? → <b>Yes, they are. / No, they aren’t.</b></p><p style="margin-top:6px;background:#fff7ed;padding:10px;border-radius:10px;border:1px solid #fed7aa"><b>Ví dụ:</b> 1. <i>Is she in the kitchen? No, she isn’t. She’s in the dining room.</i> · 2. <i>Where are Dad and Billy? They’re in the garden.</i> · 3. <i>Are they in the living room? No, they aren’t.</i></p></div>'
        :unit==='unit7'
        ?'<div class="card"><h2 style="color:#c2410c">Unit 7: Are these his trousers? — Possessive Adjectives (his / her) &amp; Plural Clothes</h2><p style="margin-top:8px"><b>• Statement:</b> This is her/his [singular]. / These are her/his [plural].</p><p><b>• Question:</b> Are + these + his/her + [plural noun]?</p><p style="margin-top:6px;background:#fff7ed;padding:10px;border-radius:10px;border:1px solid #fed7aa"><b>Short Answer:</b> <b>Yes, they are.</b> / <b>No, they aren’t.</b> · <b>Ví dụ:</b> 1. <i>This is her dress and these are his shorts.</i> · 2. <i>Are these her socks? Yes, they are.</i> · 3. <i>Are these his trousers? No, they aren’t. They’re my shorts!</i></p></div>'
        :unit==='unit6'
        ?'<div class="card"><h2 style="color:#c2410c">Unit 6: Billy’s teddy! — Possessive ’s (Mum’s book, Billy’s teddy)</h2><p style="margin-top:8px"><b>• Structure:</b> [Name / Person] + ’s + [noun]. (VD: <i>Mum’s book, Billy’s teddy</i>)</p><p><b>• Statement:</b> It + ’s + [Name]’s + [noun]. (VD: <i>It’s Grandma’s umbrella.</i>)</p><p style="margin-top:6px;background:#fff7ed;padding:10px;border-radius:10px;border:1px solid #fed7aa"><b>Ví dụ:</b> 1. <i>This is Mum’s book and this is Billy’s teddy.</i> · 2. <i>It’s Grandma’s umbrella.</i> · 3. <i>Look at Dad’s hat!</i></p></div>'
        :unit==='unit5'
        ?'<div class="card"><h2 style="color:#c2410c">Unit 5: Where’s the ball? — Prepositions of Place (in / on / under)</h2><p style="margin-top:8px"><b>• Question:</b> Where + ’s + the + [singular noun]? (VD: <i>Where’s the ball?</i>)</p><p><b>• Answer:</b> It + ’s + <b>in / on / under</b> + the + [singular noun]. (VD: <i>It’s under the tree.</i>)</p><p style="margin-top:6px;background:#fff7ed;padding:10px;border-radius:10px;border:1px solid #fed7aa"><b>Ví dụ:</b> 1. <i>Where’s the ball? It’s <b>under</b> the tree.</i> · 2. <i>Where’s the frisbee? It’s <b>in</b> the net.</i> · 3. <i>Where’s the doll? It’s <b>on</b> the slide.</i></p></div>'
        :unit==='unit4'
        ?'<div class="card"><h2 style="color:#c2410c">Unit 4: He’s a hero — Identifying Jobs (He’s/She’s &amp; Yes/No)</h2><p style="margin-top:8px"><b>• Statement:</b> He/She + ’s + a/an + [job]. (VD: <i>He’s a doctor and she’s a nurse.</i>)</p><p><b>• Question:</b> Is + he/she + a/an + [job]? (VD: <i>Is she a teacher? Yes, she is.</i>)</p><p style="margin-top:6px;background:#fff7ed;padding:10px;border-radius:10px;border:1px solid #fed7aa"><b>Short Answer:</b> <b>Yes, he/she is.</b> (không viết tắt “Yes, he’s.”) / <b>No, he/she isn’t.</b> (VD: <i>Is he a pilot? No, he isn’t. He’s a fireman.</i>)</p></div>'
        :unit==='unit3'
        ?'<div class="card"><h2 style="color:#c2410c">Unit 3: This is my nose! — Singular vs. Plural Body Parts</h2><p style="margin-top:8px"><b>• Singular (1 bộ phận):</b> This + is + my + [singular noun]. (VD: <i>This is my nose and this is my face.</i>)</p><p><b>• Plural (từ 2 trở lên):</b> These + are + my + [plural noun]. (VD: <i>These are my arms and these are my legs.</i>)</p><p style="margin-top:6px;background:#fff7ed;padding:10px;border-radius:10px;border:1px solid #fed7aa"><b>Lưu ý đặc biệt:</b> <b>1 foot</b> (số ít) → <b>2 feet</b> (số nhiều, không thêm -s!). VD: <i>These are my ten fingers.</i></p></div>'
        :unit==='unit2'
        ?'<div class="card"><h2 style="color:#c2410c">Unit 2: Playtime! — my / your &amp; Yes/No</h2><p style="margin-top:8px"><b>• Statement:</b> This + is + my/your + [singular noun]. (Đây là đồ chơi của mình / của bạn.)</p><p><b>• Question:</b> Is + this + your + [singular noun]?</p><p style="margin-top:6px;background:#fff7ed;padding:10px;border-radius:10px;border:1px solid #fed7aa"><b>Short Answer:</b> <b>Yes, it is.</b> (Đúng rồi — không viết tắt “Yes, it’s.”) / <b>No, it isn’t.</b> (Không phải — isn’t = is not).</p></div>'
        :unit==='unit1'
        ?'<div class="card"><h2 style="color:#c2410c">Unit 1: What’s this? — It’s a / an ...</h2><p style="margin-top:8px"><b>• Question:</b> What + ’s + this? (Đây là cái gì?)</p><p><b>• Answer:</b> It + ’s + a/an + [singular noun].</p><p style="margin-top:6px;background:#fff7ed;padding:10px;border-radius:10px;border:1px solid #fed7aa"><b>Quy tắc A / AN:</b> Dùng <b>an</b> trước nguyên âm <b>a, e, i, o, u</b> (ví dụ: <i>It’s <b>an</b> eraser.</i>). Dùng <b>a</b> trước phụ âm (ví dụ: <i>It’s <b>a</b> pen.</i> / <i>It’s <b>a</b> blue folder.</i>).</p></div>'
        :'<div class="card"><h2 style="color:#c2410c">Starter Unit: Hello! — Grammar Summary</h2><p style="margin-top:8px">• Hello / Goodbye / How are you? → I’m fine, thank you.</p><p>• What’s your name? → My name’s [Name].</p><p>• How old are you? → I’m [Age].</p><p>• It’s [number / colour].</p></div>';
      body+=isCol?'<div class="grid-auto">'+cols.map(c=>'<div class="card"><b>'+c.phrase+'</b> <button class="spk" onclick="speak(\\''+c.phrase.replace(/'/g,"\\\\'")+'\\')">'+SPK+'</button><div style="font-size:13px;color:#c2410c;margin:4px 0">'+c.ipa+'</div><div style="font-size:14px;font-weight:700">'+c.meaningVi+'</div><div style="font-size:12px;color:#57534e;margin-top:4px">'+c.example+'</div></div>').join('')+'</div>':grHtml;
    } else {
      if(!qList.length) initQuiz(tab,0);
      body+='<div class="subtabs">'+sets.map((s,i)=>'<button class="btn '+(qSet===i?'btn-dark':'btn-white')+'" onclick="initQuiz(\\''+tab+'\\','+i+');render()">'+s.title+'</button>').join('')+'</div>';
      if(qDone){body+='<div class="card" style="text-align:center"><h2>CONGRATULATIONS!</h2><button class="btn btn-orange" style="margin-top:12px" onclick="initQuiz(\\''+tab+'\\','+qSet+');render()">Play Again</button></div>';}
      else {const q=qList[qIdx];body+='<div class="card"><div style="font-size:13px;color:#c2410c;font-weight:800">'+curUnitName().toUpperCase()+' · Q'+(qIdx+1)+'/'+qList.length+'</div><h3 style="margin-top:6px">'+q.question+'</h3><div class="quiz-opts">'+q.options.map(o=>'<button class="opt '+(qSel===o?'ok':'')+'" onclick="ansQ(\\''+o.replace(/'/g,"\\\\'")+'\\',this)">'+o+'</button>').join('')+'</div>'+(qFb?'<div class="fb '+qFb.k+'">'+qFb.t+'</div>':'')+(qSel?'<button class="btn btn-dark" style="margin-top:12px" onclick="nextQ()">Next</button>':'')+'</div>';}
    }
  }
  const stStats=unitStats('starter'),u1Stats=unitStats('unit1'),u2Stats=unitStats('unit2'),u3Stats=unitStats('unit3'),u4Stats=unitStats('unit4'),u5Stats=unitStats('unit5'),u6Stats=unitStats('unit6'),u7Stats=unitStats('unit7'),u8Stats=unitStats('unit8'),u9Stats=unitStats('unit9'),u10Stats=unitStats('unit10'),u11Stats=unitStats('unit11'),u12Stats=unitStats('unit12'),u13Stats=unitStats('unit13'),u14Stats=unitStats('unit14'),u15Stats=unitStats('unit15');
  const doneCnt=Object.values(S.records).filter(r=>r.done).length;
  const subTitle=unit==='unit15'?"UNIT 15: LET'S PLAY BALL!!":unit==='unit14'?"UNIT 14: ACTION BOY CAN RUN!":unit==='unit13'?"UNIT 13: TIDY UP!":unit==='unit12'?"UNIT 12: DINNERTIME!":unit==='unit11'?"UNIT 11: I LIKE MONKEYS!":unit==='unit10'?"UNIT 10: A NEW FRIEND!":unit==='unit9'?"UNIT 9: LUNCHTIME!":unit==='unit8'?"UNIT 8: WHERE'S GRANDMA?":unit==='unit7'?"UNIT 7: ARE THESE HIS TROUSERS?":unit==='unit6'?"UNIT 6: BILLY'S TEDDY!":unit==='unit5'?"UNIT 5: WHERE'S THE BALL?":unit==='unit4'?"UNIT 4: HE'S A HERO":unit==='unit3'?"UNIT 3: THIS IS MY NOSE!":unit==='unit2'?"UNIT 2: PLAYTIME!":unit==='unit1'?"UNIT 1: WHAT'S THIS?":"STARTER UNIT: HELLO!";
  root.innerHTML='<header><div class="hdr-in"><div class="brand">'+(DATA.logo?'<img src="'+DATA.logo+'" alt="SKG"/>':'<div class="fallback">SKG</div>')+'<div><h1>'+DATA.brand.centerName+'</h1><p>'+DATA.brand.address+' · Hotline: '+DATA.brand.hotline+'</p><div class="sub">FAMILY AND FRIENDS 1 — '+subTitle+'</div></div></div><div class="hud"><div class="stat-txt"><div>'+S.student.name+' · <b>'+S.student.className+'</b></div><div>Score: <b>'+S.score+'</b> · Streak: <b>'+S.streak+'x</b> · Done: <b style="color:#1d4ed8">'+doneCnt+'</b></div></div><button class="btn btn-orange" onclick="showReport=true;render()">Result Report (PNG / PDF)</button></div></div><div class="band"><div class="band-in"><div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800;color:#9a3412;margin-bottom:6px"><span>SELECT UNIT · FAMILY AND FRIENDS 1</span><span>Starter · Unit 1–15</span></div><div class="unit-row"><button class="unit-btn '+(unit==='starter'?'active':'')+'" onclick="switchUnit(\\'starter\\')"><div><div>Starter Unit: Hello!</div><small>Greetings, Numbers &amp; Colours · 20 Words</small></div><div class="u-meta">'+stStats.pts+' pts<span>'+stStats.done+' done</span></div></button><button class="unit-btn '+(unit==='unit1'?'active':'')+'" onclick="switchUnit(\\'unit1\\')"><div><div>Unit 1: What’s this?</div><small>Classroom Objects &amp; a/an · 15 Words</small></div><div class="u-meta">'+u1Stats.pts+' pts<span>'+u1Stats.done+' done</span></div></button><button class="unit-btn '+(unit==='unit2'?'active':'')+'" onclick="switchUnit(\\'unit2\\')"><div><div>Unit 2: Playtime!</div><small>Toys &amp; my/your · 15 Words</small></div><div class="u-meta">'+u2Stats.pts+' pts<span>'+u2Stats.done+' done</span></div></button><button class="unit-btn '+(unit==='unit3'?'active':'')+'" onclick="switchUnit(\\'unit3\\')"><div><div>Unit 3: This is my nose!</div><small>Body Parts &amp; This/These · 15 Words</small></div><div class="u-meta">'+u3Stats.pts+' pts<span>'+u3Stats.done+' done</span></div></button><button class="unit-btn '+(unit==='unit4'?'active':'')+'" onclick="switchUnit(\\'unit4\\')"><div><div>Unit 4: He’s a hero</div><small>Jobs &amp; He’s/She’s · 15 Words</small></div><div class="u-meta">'+u4Stats.pts+' pts<span>'+u4Stats.done+' done</span></div></button><button class="unit-btn '+(unit==='unit5'?'active':'')+'" onclick="switchUnit(\\'unit5\\')"><div><div>Unit 5: Where’s the ball?</div><small>Park &amp; in/on/under · 15 Words</small></div><div class="u-meta">'+u5Stats.pts+' pts<span>'+u5Stats.done+' done</span></div></button><button class="unit-btn '+(unit==='unit6'?'active':'')+'" onclick="switchUnit(\\'unit6\\')"><div><div>Unit 6: Billy’s teddy!</div><small>Family &amp; ’s · 15 Words</small></div><div class="u-meta">'+u6Stats.pts+' pts<span>'+u6Stats.done+' done</span></div></button><button class="unit-btn '+(unit==='unit7'?'active':'')+'" onclick="switchUnit(\\'unit7\\')"><div><div>Unit 7: Are these his trousers?</div><small>Clothes &amp; his/her · 15 Words</small></div><div class="u-meta">'+u7Stats.pts+' pts<span>'+u7Stats.done+' done</span></div></button><button class="unit-btn '+(unit==='unit8'?'active':'')+'" onclick="switchUnit(\\'unit8\\')"><div><div>Unit 8: Where’s Grandma?</div><small>House &amp; Rooms · 15 Words</small></div><div class="u-meta">'+u8Stats.pts+' pts<span>'+u8Stats.done+' done</span></div></button><button class="unit-btn '+(unit==='unit9'?'active':'')+'" onclick="switchUnit(\\'unit9\\')"><div><div>Unit 9: Lunchtime!</div><small>Food &amp; I’ve got · 15 Words</small></div><div class="u-meta">'+u9Stats.pts+' pts<span>'+u9Stats.done+' done</span></div></button><button class="unit-btn '+(unit==='unit10'?'active':'')+'" onclick="switchUnit(\\'unit10\\')"><div><div>Unit 10: A new friend!</div><small>Hair &amp; Shapes · 15 Words</small></div><div class="u-meta">'+u10Stats.pts+' pts<span>'+u10Stats.done+' done</span></div></button><button class="unit-btn '+(unit==='unit11'?'active':'')+'" onclick="switchUnit(\\'unit11\\')"><div><div>Unit 11: I like monkeys!</div><small>Zoo &amp; I like/don’t · 15 Words</small></div><div class="u-meta">'+u11Stats.pts+' pts<span>'+u11Stats.done+' done</span></div></button><button class="unit-btn '+(unit==='unit12'?'active':'')+'" onclick="switchUnit(\\'unit12\\')"><div><div>Unit 12: Dinnertime!</div><small>Food &amp; Do you like? · 15 Words</small></div><div class="u-meta">'+u12Stats.pts+' pts<span>'+u12Stats.done+' done</span></div></button><button class="unit-btn '+(unit==='unit13'?'active':'')+'" onclick="switchUnit(\\'unit13\\')"><div><div>Unit 13: Tidy up!</div><small>There’s/are &amp; 11–20 · 17 Words</small></div><div class="u-meta">'+u13Stats.pts+' pts<span>'+u13Stats.done+' done</span></div></button><button class="unit-btn '+(unit==='unit14'?'active':'')+'" onclick="switchUnit(\\'unit14\\')"><div><div>Unit 14: Action Boy can run!</div><small>Actions &amp; can/can’t · 15 Words</small></div><div class="u-meta">'+u14Stats.pts+' pts<span>'+u14Stats.done+' done</span></div></button><button class="unit-btn '+(unit==='unit15'?'active':'')+'" onclick="switchUnit(\\'unit15\\')"><div><div>Unit 15: Let’s play ball!!</div><small>Beach &amp; Let’s… · 15 Words</small></div><div class="u-meta">'+u15Stats.pts+' pts<span>'+u15Stats.done+' done</span></div></button></div><div class="tabs"><button class="tab '+(tab==='vocab'?'active':'')+'" onclick="tab=\\'vocab\\';sub=\\'learn\\';render()"><div>1. Vocabulary<small>'+curUnitName()+' · '+vocab.length+' Words &amp; 4 Games</small></div></button><button class="tab '+(tab==='col'?'active':'')+'" onclick="tab=\\'col\\';sub=\\'learn\\';render()"><div>2. Structures &amp; Collocations<small>'+curUnitName()+' · 20 Phrases &amp; 4 Sets</small></div></button><button class="tab '+(tab==='gr'?'active':'')+'" onclick="tab=\\'gr\\';sub=\\'learn\\';render()"><div>3. Grammar<small>'+curUnitName()+' · 4 × 10 MCQs</small></div></button></div></div></div></header><main>'+body+'</main>'+(showReport?'<div class="modal-bg"><div class="modal" id="rep"><h2 style="color:#c2410c">'+DATA.brand.centerName+' — REPORT</h2><p><b>'+S.student.name+'</b> · '+S.student.className+' · Score: <b>'+S.score+'</b> · Wrong: <b>'+S.wrong+'</b></p><table><tr><th>Task</th><th>Status</th><th>Score</th><th>Wrong</th></tr>'+Object.values(S.records).map(r=>'<tr><td>'+r.sec+' - '+r.title+'</td><td>'+(r.done?'DONE':'PROGRESS')+'</td><td>'+r.score+'</td><td>'+r.wrong+'</td></tr>').join('')+'</table><div class="noprint" style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-orange" onclick="exportPng()">Save PNG Image</button><button class="btn btn-green" onclick="window.print()">Print / PDF</button><button class="btn btn-dark" onclick="showReport=false;render()">Close</button></div></div></div>':'');
  if(tab==='vocab'&&sub==='practice'&&vGame==='balloon'){mountBalloonCanvas();}else if(bRaf){cancelAnimationFrame(bRaf);bRaf=0;}
}
function mountBalloonCanvas(){const cv=document.getElementById('bcv');if(!cv)return;if(bRaf)cancelAnimationFrame(bRaf);const ctx=cv.getContext('2d');let tk=0;const loop=()=>{if(!document.getElementById('bcv'))return;tk+=.025;const w=cv.width,h=cv.height;const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#dbeafe');g.addColorStop(.55,'#fef9c3');g.addColorStop(1,'#fff7ed');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.fillStyle='rgba(255,255,255,.72)';for(let c=0;c<3;c++){const cx=((tk*(8+c*2)+c*280)%(w+160))-80,cy=72+c*68;ctx.beginPath();ctx.arc(cx,cy,22,0,7);ctx.arc(cx+22,cy-7,26,0,7);ctx.arc(cx+46,cy,20,0,7);ctx.fill();}bBalloons.forEach(b=>{if(b.pop)return;if(bStatus==='playing'){b.y-=b.vy;b.x=b.bx+Math.sin(tk*1.4+b.ph)*16;if(b.y<-b.ry-40)b.y=h+b.ry+36;}ctx.strokeStyle='rgba(87,83,78,.45)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(b.x,b.y+b.ry+5);ctx.lineTo(b.x+Math.sin(tk*2+b.ph)*6,b.y+b.ry+56);ctx.stroke();ctx.fillStyle=b.f;ctx.strokeStyle=b.s;ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(b.x,b.y,b.rx,b.ry,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(b.x-b.rx*.35,b.y-b.ry*.32,b.rx*.2,b.ry*.3,-.45,0,7);ctx.fill();ctx.fillStyle='#1c1917';ctx.font='800 '+(b.wd.word.length>=8?15:20)+'px Be Vietnam Pro,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(b.wd.word,b.x,b.y);});bConf=bConf.filter(p=>p.al>.02);bConf.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.18;p.rot+=p.vr;p.al-=.018;ctx.save();ctx.globalAlpha=Math.max(0,p.al);ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillStyle=p.c;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.restore();});bRaf=requestAnimationFrame(loop);};bRaf=requestAnimationFrame(loop);cv.onclick=e=>{if(bStatus!=='playing'||!bTarget||bLock)return;const r=cv.getBoundingClientRect();const px=(e.clientX-r.left)*(cv.width/r.width),py=(e.clientY-r.top)*(cv.height/r.height);let hit=null;for(let i=bBalloons.length-1;i>=0;i--){const b=bBalloons[i];if(b.pop)continue;const nx=(px-b.x)/(b.rx*1.12),ny=(py-b.y)/(b.ry*1.12);if(nx*nx+ny*ny<=1){hit=b;break;}}if(!hit)return;const tid=taskId('v-balloon'),sec=taskSec('1. VOCABULARY');if(hit.wd.id===bTarget.id){bLock=true;hit.pop=true;popFx();const cols=['#ea580c','#facc15','#22c55e','#3b82f6','#ec4899','#a855f7'];for(let i=0;i<40;i++){const a=Math.random()*6.28,sp=2.5+Math.random()*5.5;bConf.push({x:hit.x,y:hit.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-2,w:7+Math.random()*5,h:5+Math.random()*4,rot:Math.random()*6,vr:(Math.random()-.5)*.25,c:cols[i%cols.length],al:1});}const p=ok(tid,sec,'Balloon Pop',Date.now()-tStart<5000);bPopped++;bFb={k:'ok',t:p+' +10 pts · '+bTarget.word+' = '+bTarget.meaningVi};if(bPopped>=10){bStatus='won';doneTask(tid,sec,'Balloon Pop');render();}else{setTimeout(()=>{bTarget=bQueue[bPopped];bHint=false;bLock=false;tStart=Date.now();spawnWave(bTarget);speak(bTarget.word,.9);render();},820);}}else{bad(tid,sec,'Balloon Pop');bHearts=Math.max(0,bHearts-1);const wrap=document.getElementById('b-wrap');if(wrap){wrap.classList.add('shake');setTimeout(()=>wrap.classList.remove('shake'),450);}bFb={k:'bad',t:'Oooop... That was "'+hit.wd.word+'"! -1 heart.'};if(bHearts===0)bStatus='gameover';else setTimeout(()=>speak(bTarget.word,.9),500);render();}};}
window.pickL=id=>{selWord=curVocab().find(w=>w.id===id);tStart=Date.now();speak(selWord.word);render();};
window.pickR=(id,el)=>{if(!selWord)return;const tid=taskId('v-match'),sec=taskSec('1. VOCABULARY');if(selWord.id===id){const p=ok(tid,sec,'Look & Match',Date.now()-tStart<5000);mDone.push(id);mFb={k:'ok',t:p+' +10 pts · '+selWord.word+' = '+selWord.meaningVi};selWord=null;if(mDone.length===mLeft.length)doneTask(tid,sec,'Look & Match');render();}else{bad(tid,sec,'Look & Match');el.classList.add('shake');mFb={k:'bad',t:'Oooop... Try again!'};setTimeout(()=>el.classList.remove('shake'),450);render();}};
window.putCar=id=>{const item=trBank.find(x=>x.id===id);const slot=trCars.findIndex(x=>x===null);if(!item||slot===-1||trOk)return;trCars[slot]=item;trBank=trBank.filter(x=>x.id!==id);render();};
window.dropCar=slot=>{if(!trDrag)return;const item=trBank.find(x=>x.id===trDrag);if(!item||trOk)return;const old=trCars[slot];trCars[slot]=item;trBank=trBank.filter(x=>x.id!==trDrag);if(old)trBank.push(old);trDrag=null;render();};
window.retCar=slot=>{if(!trCars[slot]||trOk)return;trBank.push(trCars[slot]);trCars[slot]=null;render();};
window.chkTrain=()=>{const list=curTrain(),s=list[trIdx];if(trCars.some(c=>!c))return;const tid=taskId('v-train'),sec=taskSec('1. VOCABULARY');const built=trCars.map(c=>c.text).join(' ');if(built===s.sentence){trOk=true;ok(tid,sec,'Word Train',Date.now()-tStart<5000);whistleFx(s.sentence);if(trIdx===list.length-1)doneTask(tid,sec,'Word Train');render();}else{bad(tid,sec,'Word Train');}};
window.flipMem=u=>{const c=memDeck.find(x=>x.u===u);if(!c||memDone.includes(c.w.id)||memOpen.includes(u)||memOpen.length>=2)return;const tid=taskId('v-mem'),sec=taskSec('1. VOCABULARY');if(c.k==='w')speak(c.w.word);memOpen.push(u);render();if(memOpen.length===2){memMoves++;const a=memDeck.find(x=>x.u===memOpen[0]);if(a.w.id===c.w.id){tone(659,.14,'sine',.1,0);tone(880,.2,'sine',.1,.1);ok(tid,sec,'Memory 4×3',false);speak(c.w.word,.92,false);memDone.push(a.w.id);memOpen=[];if(memDone.length===6)doneTask(tid,sec,'Memory 4×3');render();}else{bad(tid,sec,'Memory 4×3');setTimeout(()=>{memOpen=[];render();},750);}}};
window.ansQ=(o,el)=>{const q=qList[qIdx];if(qSel)return;const tid=taskId(tab+'-'+qSet),sec=taskSec(tab==='col'?'2. STRUCTURES':'3. GRAMMAR');if(o===q.answer){qSel=o;const p=ok(tid,sec,'Set '+(qSet+1),Date.now()-tStart<5000);qFb={k:'ok',t:p+' +10 pts — '+q.explanationVi};render();}else{bad(tid,sec,'Set '+(qSet+1));el.classList.add('shake');qFb={k:'bad',t:'Oooop... Try again! '+q.explanationVi};render();}};
window.nextQ=()=>{if(qIdx<qList.length-1){qIdx++;qSel=null;qFb=null;tStart=Date.now();render();}else{qDone=true;doneTask(taskId(tab+'-'+qSet),taskSec(tab==='col'?'2. STRUCTURES':'3. GRAMMAR'),'Set '+(qSet+1));}};
render();
</script>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'SKG_FF1_Starter_to_Unit15_GoogleSites.html';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
