//import { google } from 'googleapis';
import fetch from 'node-fetch';

export default async function handler(req, res) {
    try {
      const { a, b, o, i, img } = req.query;
      console.log('[goto] Nueva solicitud', { path: req.url, a, b, o, i, img });

      // ========== CONFIGURACIÓN DE IMÁGENES ==========
      // Para usar: /api/goto?i=CODIGO o /api/goto?img=CODIGO
      const imagesConfig = {
        i1: 'https://firebasestorage.googleapis.com/v0/b/play-c33aa.firebasestorage.app/o/9035%20-%20CPC%2FScreenshot%202025-09-25%20at%2000.24.11%204.jpg?alt=media&token=932e0c3c-687c-41a2-86f2-b13f2960b28b',
        i2: 'https://firebasestorage.googleapis.com/v0/b/play-c33aa.firebasestorage.app/o/9035%20-%20CPC%2FScreenshot%202025-09-25%20at%2000.24.27%20(1).jpg?alt=media&token=dca7b9d3-4c14-4d9c-b4a3-206f10902890',
        logo: 'https://example.com/logo.png',
        // Agrega más imágenes aquí con códigos cortos
      };

      // ========== MANEJO DE IMÁGENES ==========
      // Verificación temprana de imagen (redirige antes de cualquier otra lógica)
      const imageCode = i || img;
      if (imageCode) {
        console.log('[goto][image] Solicitando imagen:', imageCode);
        const imageUrl = imagesConfig[imageCode];
        
        if (!imageUrl) {
          console.error('[goto][image] Código de imagen no encontrado:', imageCode);
          return res.status(404).send(`Image code '${imageCode}' not found`);
        }
        
        console.log('[goto][image] Redirigiendo a:', imageUrl);
        res.setHeader('Cache-Control', 'public, max-age=3600');
        return res.redirect(302, imageUrl);
      }
      // ========================================
  
      if (o) {
        if (o === 'pix') {
          const sub1 = req.query.sub1 || null;
          const sub2 = req.query.sub2 || null;
          console.log('[goto][pix] Params extraídos', { sub1, sub2 });
          // Enviar el OPEN al proxy
          try {
            const baseUrl = 'https://amelimp.com';
            const endpoint = `${baseUrl}/internal/record-evt`;
            const payload = {
              evtType: 'open',
              campaignId: sub2,
              salsaEncryptedRecipient: sub1,
            };
            console.log('[goto][pix] Enviando a proxy', { endpoint, payload });
            console.log('[goto][pix] Request body:', JSON.stringify(payload));
            
           fetch(endpoint, {
             method: 'POST',
             headers: { 'Content-Type': 'application/json' },
             body: JSON.stringify(payload),
           }).catch(err => {
             console.error('[goto][pix] Error en fetch al proxy:', err.message);
           });
          } catch (err) {
            console.error('[goto][pix] Error enviando OPEN al proxy:', err);
          }
          
          // Guardar en Google Sheets - COMENTADO TEMPORALMENTE
          // try {
          //   await saveToGoogleSheet(sub1, sub2);
          // } catch (err) {
          //   console.error('[goto][pix] Error guardando en Google Sheets:', err);
          // } 

          console.log('[goto][pix] Devolviendo pixel');
          const gif = 'R0lGODlhAQABAIAAAP///////yH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
          const gifBuffer = Buffer.from(gif, 'base64');
          res.writeHead(200, {'Content-Type': 'image/gif'});
          res.end(gifBuffer); 
          return; 
        }
      }
  
      // Verificar si el par�metro 'a' est� presente solo si 'o' no est�
      if (!a) {
        console.error('Falta el par�metro "a"');
        return res.status(400).send('Falta el par�metro "a"');
      }
  
      const redirects = {
         // 4455
    txy: {
      r: 'https://www.zopistreo.com/BD7N3BM8/8TXLMPS/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA9B5K-OJ5f-J',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1Q_78BNPw7-d5CuJZq1JQPQ2ZdY6WzRTPiQAKE6J-n38EnMAuzPeEmIByQUSo9XlqcPHWPw3wR0ygghexEo6yFdb9Rj1j0Gk5CtgHqExLnn_sGBX7nY4AWMeqFBuPpzqBBxaOoXjf13JUmCAbaCYmkVtnjzmTmL1Ngrgh4c9AFixoZt-jvP8_QdAVHecTncuK6iVvNTz'
    },
    // 7155
    sop: {
      r: 'https://www.zopistreo.com/BD7N3BM8/FMT3WT4/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA5KYVnbJ5vui',
      p: 'https://www.zopistreo.com/BD7N3BM8/FMT3WT4/?__efq=6PtXmetBCNGHxNR2SweBcqVD6UyDyKMb8qBbTYBZxuhG0TRJ9aeCcU4HKrqk9hpVSgDx6LySdHo',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1XLkLiSysuRFbd2eCu-bL9jY9-JbpH_aUAGbWLzf_IyuEnMAuzPeEuJI5W-5Kwa_BHUXW41wRdsBdmwOa_y-htKuPDYc0U2qkCxAaPdLYdfiWhNpN9YvkajR4YKKeq1qeVCj0dzIJDtWQQhBJpLRrnnVNHrwR7PAos5Gf51lIE43-cfQ9jastiTFfkcYB0PEbcE2KaFJ'
    },
    // 8025
    abc: {
      r: 'https://www.zalkkweet.com/BCSQZXDD/H718H5B/?__efq=1XzZiNTLF3BH8a68yB2ic3bQ7GLRylXk',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1SUyeF2aIlf5DKHKP4nVjbNEp_Anje7x6p99-5h6V6gnEm0AtzDyDFG3Cx7nzI6bUTUUbqVi8i0DaRTagnGOzXSrourRL6Ebnbb0wTdID6Ms5OS65gJ8mfiyR3UrdRHmDTZgtHmxof2L3n8oJS59CDb16UCVLEx8D5lcbJQxqSTtiHX1B-uWhPN4kkM6Man5'
    },
    // 7501
    bat: {
      r: 'https://www.zopistreo.com/BD7N3BM8/G91KKH6/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA5K0oUb8gZJ4',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1ZI56TLZJ8uiqpb4P74UuKBC6HFoh3OKCWSTepXVxn6-EmAAuzPeEuFKuG0swtgNXjLcG6gnjQ-0tFf5yNlh8YAkHiZZhELRJi6D1r-5yJkLdKnPEZQHr3eukpk_shp0uYm6TbI6jan10IvZk5klzMBLQDzCE1zVxr0URHW8uxdwEmI'
    },
    // 8685 
    unv: {
      r: 'https://www.zopistreo.com/BD7N3BM8/JCPRJW2/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAxj8EQAiscaM',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1QUKitxMlcfDs1Lee8ZNiiMFXv96sED3yU-EV6JABBbNEm0AuzPeEvRW5gKVJqN6BXZmQX7IdpfPKm_jb1-1A2DXVySyhhn143Qe7GRFs6PudJWnlLsvY-rwE8pcH2AsoIlwOBpPRkE_RQK_xPf92nxAbmbzVbq0mZI8gUrW9dWaLx3XUd9u2sGfwwTwBpRc'
    },
    // 7412 link gaston
    azx: {
      r: 'https://www.zopistreo.com/BD7N3BM8/G4KZZ15/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA98sDp0JtwNQ',
      p: 'https://www.zopistreo.com/BD7N3BM8/G4KZZ15/?__efq=tKVRqAYnEXxo4Ds_KOfghZuCvcMiI7oI6MvjlptBHyCmym-4f5_jHSTidnLxbPbjIATR2fe4Hys',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1WziMwUbrQpRXv6UnfYka1lJN6nl3cPiGV1t_dxSnjd2EnEAuzPeEmwWZRTwajKRHRdiI1jv8oFtNQQ1vqksgsu4LUbSyliTJx1sBPJa1nkimcXGgu4NB0z_8MCYAEt5NfbqT3cfQSUbZeSBPvbq_YZPDT23hyZRh9WrL0IcIoYgT4UlJGbA-59hcpFwi-gH5z7EwA'
    },
    // 8358
    hgv: {
      r: 'https://www.zopistreo.com/BD7N3BM8/HRHNN7H/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA93NzibHv6gk',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1SAEK487tNxmmyBctZoZgwhuweQEgO9DataF2DNw0IeKEnMAuzPeEoUwNL9t_bb4JdfINYLvobNTjHqrAb-EGHJdfRK-hs8MLeHKVS6L_GrYwdKmaK4gfM-2yB1jNQGQskr4mYcjaPFsa2igUznADC_Bni7aHfCzSVdlrSz7RHqSD8kjju1I618v7DKwjAT_jmLe_QGH'
    },
    // 3776 
    ksw: {
      r: 'https://www.zopistreo.com/BD7N3BM8/7N8NS1K/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA3J0PhaHyu1P',
      p: 'https://www.zopistreo.com/BD7N3BM8/7N8NS1K/?__efq=r4edj8eXlxKv30bU3E9-Ei73s-VP8txmHTK5u3wg6A-RHXtWVXcWtLiHUZDX4gUxuzTIOYi-9dY',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1X4Q0p2jihShK9jHTOdjAjFX-rP21UH4qNQAdww4pAPmEocBALsz3hJxFgZ6g4tBHdNCvTBGw177BUaZoufw2jgi6YmfPwO4pr_mTrtdmqR2ZVOfsmxJRw8XkAg8pZnk8dxr0dIM2myYzIyYXmm5KMYigt3DPxx1iv9g_i7iSK677r5Mw-B8SpkRNrm5SmSBOtArru41zOgMPO2XvO6PiGbSl2wuKvAFWwW_'
    },
    // 8595
    muy: {
      r: 'https://www.zopistreo.com/BD7N3BM8/J78S2MD/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAz9hq7WTagdP',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1WgZ7DSsyNpeJtJYSzfjUy56dSQrhey_s6DNsAdfwBp-EnEAuzPeEsjGdkp3iCfOtFC_BC0ZWEZXXAtxtpWZl1XnxxMcDI65TS8aAQUtGSzSE7f9UVLY_vd1uYnd6v65c-IyhWbbNNsDVrNiwZ0UXMRbqsTDOVMlSAnXURGX6HY57j99TO2iyTlsCGSAcMcJUZHSCA'
    },
    // 8534
    osd: {
      r: 'https://www.zalkkweet.com/BCSQZXDD/J4845QC/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA--tzxMtGp9w',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1RDMY0VNIlclvA9jt8t-UcAOixvjJYulnJmf5giQdU0FEnMAuzPeEq6ASMNhY_sbYzkVR4jr9Ie1ihdyU8uX-YWogFmZwB1_Nkdh9ER0qp3NWkPeuYSWv2D4z5HYtwws2RAviyduQGfdQu288Gcc1KMBEKN1vYcgsNVEL4blA_mDPeJZotP3Q5by4Cs7luBaJV_Dz7Og'
    },
    // 7295 
    sqe: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/FWRHKW4/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA_qstJevw5Gw',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1dXA6-2ihq9Ua7GjN6j_bH4lOpJUzB9RUvExIpeLepcpEnAA4fMW2eWGraGQqQT4u8UcUf4Xxxy34gr6Hhw2y7JjKCRBDFhTNPcqUccHv4LhdF0Y7O2LtxLwx12LjYxD2B_3Avh25PibYiHjxgWljeOqZjeq6Bd_4f0ehmAk8qp5tWzYo7l8h00IGBIgzzXcxtxq'
    },
    // 6697 link gaston
    dgh: {
      r: 'https://www.zopistreo.com/BD7N3BM8/DT539R2/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA0dEEoNH84ub',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1YNj7Et0JIIXRkwBVdWNjrHhIfo3Nfj--18PevOU0CywEm0AuzPeEk0cIRjoOnYZptCgdHgJ6A4_G6anWVXp2yIagJ7XyzaEtRgPOGe73DDrm9cAmpRdOwAHGPIucj2aXqEZczZat-abKtDid66QcvOqBFSEddx_Om17A2N_HmgZMfrOBndjSPkxJJ1iS-Wb'
    },
    // 5859 
    mni: {
      r: 'https://www.zopistreo.com/BD7N3BM8/CCKC128/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA0yESFHa7xVW',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1XNM_kb1ANEDYYZzF99oSIfGHh2cDG9u4oTzxVM5mpUEEnQAuzPeEn4wB2c07UbVB3O8DGZl0qI9pTuh7s0Wkk3HDSqy3GfVMpR62OEcgr2annLxXBP0D4QWmDhi6MbOvGNKVCqwqph0gNbIFPxDGm_khWVT3S7xzDclrQILmMDglxci5XbpxGOaWuSr_rA4JBBHst23Bg'
    },
    // 8238 
    khg: {
      r: 'https://www.zopistreo.com/BD7N3BM8/HKK2MWM/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAxe33Cej6Bmh',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1euX9bIbm0wiEudwjckZ_2xdJeSMqbYfXHH8-cOWTeRvElYAuzPeEu6Il0K63siLn0h_4zu9b0v2rI9YUENTsqO8bidKVXyCQTPA0BGj6nz86zLtGXxud47Me4VncOQjy4_ARoR6wPfLc3FKH9t9SuXa9UD59XpqPg'
    },
    // 7085 
    sxd: {
      r: 'https://www.zopistreo.com/BD7N3BM8/FJCW3BL/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA1YffZXtA7sx',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1TwONpqpTdhIgxvssrl8oEqr-DN9zduS4wcijkPaRqupEnEAuzPeEredWpqy6zhFFZbi3WTEXk7YgKcXsXHj4RXExX3jXE0JnQuhmXq2XpSneiX3lQQ97xcfhYaQyTCD1Wz1oy5zmhb4VWEk6JfzMBZKJ6fZNtHWXg5Ly655j7ZPsydn7dDWcVz6bqbuRmelsev2VQ'
    },
    // 4487 
    dfy: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/8XJ2X98/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA6OFIW4ZGS4m',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1eM_7syBvlg3bkZA_BusDfY4G33MBggceEUPGntHbMAqEnIA4fMW2dtwISS1H3AJWf0rCdwZ8vDP7iUjW49IcJ1hku923PMxPX2nQQDA4jsst4IHJIaiApzkJmp5XgWS85SpgsMiA5m3ROHczBT0xTryMgBw6pFKOd4g-EiMtJonT5rU_Y-FrPumVYiUI9AyJ--gCCU'
    },
    // 6056 
    kgt: {
      r: 'https://www.zopistreo.com/BD7N3BM8/CPBX21T/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA6i_eLbqBwvd',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1TjBMMIEkCsQsBwNAiXZlQRBX-Ciw0ISusClQVE7DhOAEkQAuzPeEqkcJuu1rkb5dI0iF3sPgxZrbWekUJiueWjkirZMKNQxwKdZ8qMh_ylw3yLMyI1C-WqJVsy8zcQ_X9anvd61pg'
    },
    // 1587 actualizar
    ozq: {
      r: 'https://www.zalkkweet.com/BCSQZXDD/3RNSZZJ/?__efq=1XzZiNTLF3CD0DQwbDhaoYz7ilfejgeO',
      p: 'https://www.zalkkweet.com/BCSQZXDD/3RNSZZJ/?__efq=LeZe4jAHki-7KOQemI3MMXLLNeSZaFHISsExnfl0d50',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1bHswsYBGK56PwjXqjbphH670yPwot2TalpnwLBzTv5jEogBALcw8gyO9no2XbK4tBCg_2fN8Q1MxlyCw-0xA1I7OyFyyPvztvRMH3scRxMheHNpIUZiam7m0IWTYOgUXke4C30pYkel99QU8pZBJ9alwHiURuLGA5marK4owKqxgiTpAl4QZkUeT9I4R586zvlbFFwGRSb7z-UbnJ5PDcz2BzmHT8MzybhS0A'
    },
    // 4150 
    ewp: {
      r: 'https://www.zopistreo.com/BD7N3BM8/8BS378M/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA_7nwGHUnBHX',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1dm9WWT280qLeDWOnXhrQFnrDitj2ABw2SX43j-oKDM2EnMAuzPeEtMe6oYcMy5hE8n7aoZzC5W0FRMWlGOgrZaXX2QSbj4YWvltg9rOrKK2HluTbfWpXRdzDqX0tCz1dWiFmPvdKmtVVCZT8ajnmZLGDNQFNRY-W5mGWYoG-AAWhJEgG2M-6J1ClemdU-8NHORKKf5R'
    },
    // 8535 
    ntp: {
      r: 'https://www.zopistreo.com/BD7N3BM8/J49H2GZ/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA4TlOIF6cOMW',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1ccxtjHn8LZ4Zh0uF8OVv5NGCWSFKub8Fixf14k_XI1REpMBALsz3hLr2e0-aS4q1Dxj4rrbHffkqqqm4yOnA0vc2dOAjw0iHNB8MMF4ghoynHceRRhE7ixAakoOiAELSNnbTFPaoHczyKu3qk8cmeDKMR5wIDqFFyoHFSUVZ32hPNnKuD95aUVDGXIsuYwJ1FvFMtPIfpjMYHCKq8tXRp6HmGbnBLdl76KhH6t7V5IpWAoFsWgn'
    },
    // 8875 actualizar
    san: {
      r: 'https://www.zalkkweet.com/BCSQZXDD/JP5MDPD/?__efq=1XzZiNTLF3CZ5xMMfsCP4SDsc3j4f90F',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1XwauF48kGP6bperFRsCwR3wwZHlK9UGAaLfifKipQr8EosBALcw8gy0VodEQzH2LQ4STS-xYZEgh0xYl8KMsqmw6GSdEb6ffxGpl_ysLOow0DL1YoTy662hNyht4dAvyVwlk9YjH6ALrnl4AmkwzERnVDcUvdsmXiA242XvnK5T5FBfyzK_XD_oFfRKCqeN6bP1NMXTSUO94GZpILLM5YYaKs37sXtxUeokFZSL3Q'
    },
    // 6672 
    wiz: {
      r: 'https://www.zopistreo.com/BD7N3BM8/DRWC7CT/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA6zWrl5vIwdv',
      p: 'https://www.zopistreo.com/BD7N3BM8/DRWC7CT/?__efq=z63ckHk49yYdBMdwporrfBHz5SPIhIw6Xom6kd2PIOxSqLYyFO-7YJ6BJb0gG0oifCtaeRR9Gwk',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1UeAvYWItFzcfU2egjbuupfxemV4Xkdqv6ovwxnMrebGEnIAuzPeEpUXcBRXZysC6DyjE6zj9P5rStcq4CkAk_kfzT9cfaARPwvySrDhIgpWBn6wCUW_6FGCeKBCFjBI64eOHe-VhNlEFlXgsrPqQ2P4d26iBXPpQq64ePz8ZcCaYpibA0j0Oe6MxC0KLfSKa7smqX4'
    },
    // 8549 
    gla: {
      r: 'https://www.zopistreo.com/BD7N3BM8/J4ZXDRG/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA5spsOOiDOCd',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1VjTYEheOWWtjJt6QDaGoAPKnW35DHmP8euJAGw80v70EnEAuzPeEq2-1TOBiGrEGYb_EANHPPUtYuRYaxkLhOcpLz-N1pDe7E77vZFQ1hELp0qznJNKbiDiupKw-sW1Z0IeKBENFInZlbI0ImV0SinE5LMEH6pK-KeQjMzrefNd9eAufjVZF-xyqHYAcuEvqZgRMg'
    },
    // 7089 actualizar
    car: {
      r: 'https://www.zalkkweet.com/BCSQZXDD/FJKFL92/?__efq=1XzZiNTLF3A9Ky9T4ikuLPyUDBA_kIeb',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1b5VtgLLBsmQ_6kT0dVdv9Vfw28xB34kdH4mGDVxMROIElEAtzDyDOfJkebgo72dbSH8jba1Qqw9aHXEoLzDpKqU9rAARRcTLuCXF3GCaSByLffNoiZtHBKbn1sqOBbUNnkqILPhPbcJl5y977WByjAEMEw'
    },
    // 8707 actualizar
    mat: {
      r: 'https://www.zalkkweet.com/BCSQZXDD/JDSC13D/?__efq=1XzZiNTLF3Ap_Ai-zw_ArU-B8LhCwqi5',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1WcpGx3VAY1vz_QG-QmnK1MyRmPtVwnI4LFS_bnpPOhEEnMAtzDyDCl68cEfdtXPuvCsF3_yaxwDRaTq1WobpV4_VTLn1T-OPACT7dmXlk548uBB9odzAVmeHOnlXgirDTyKHFd11hFSB5Ezt9gbGoEnFIlWjHhl8KvJraLGihN3zEUXB4z1oXVnnOKSDswbn_K2CEDH'
    },
    // 8845 
    djs: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/JMMZWM6/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAxlFlPnngNdb',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1RbPHx0KsFlZdB9yCbIspVu7VJBYNYACWCP5McRqGsGuEnEA4fMW2d16sDLHKkfgiL3GfNEcqxJqsuJbiqq4WJ-FUkZJso9I8diOuFeNHDs-jM9TfcACoiDeiT7KuG093bnQtJ2xwOEm80V-12MEIIymENs32Jvi7UA_5-RJb1P9Y6PO9I1K35dYK6aC4pAOuWrh1Q'
    },
    // 7909
    hel: {
      r: 'https://www.zopistreo.com/BD7N3BM8/H1861QW/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAyxRL8yVLcLW',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1XfI5-DETlse8lX2WW31dbBnZxYzI9Wf774F1xQTwi9AEnUAuzPeEtYmirOKD4DDggd1xXUs1H2YV4x_Mh2I3WTgAj5VVePBb_-RCAfyBYPevCkIElSE3_7neFwvZ3yYjs6oGeA1dC82jWKMrY3ciIUBmQ3zd3tLgYAdpx885LqOGrl3Qs53tV9cqxQdm0NmusSNRjjETTU'
    },
    // 7741 actualizar
    hin: {
      r: 'https://www.zalkkweet.com/BCSQZXDD/GNWTL4W/?__efq=1XzZiNTLF3DYLUcIvB1J-_srPDBySDiV',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1TBEHKgtZNGPWfMYgZKGD-ds3WPgIJjyCDfE4N-5kNYjEnEAtzDyDEQflAHU8-KfpzyjRQbhdDOzCtcaG9ohJlbxLisE6W6EVzbdK2p_OBuGR5tH2R_oNsnQcVntkyLU3Eu3TZRSzuQuDVn7fVUGu3ce_aXumCfwP58Z1LmDAHT0W7tvhofxKIWYyswEo2CErmamEw'
    },
    // 6136 
    tim: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/CTB1NWF/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA3TWAYuoYgnv',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1Rn8RFdOyG6Eo8kPoqDwczpRYKDZ74Xr268duJpiteCUEk4A4fMW2cPxb5_TW1rVC3v45RBsROU3x7rj0AHbeyfNizbX2TGPQGqitAYnAHgYZ5HsH8KUaxx-T6uxFJe6pQojJZWCAR5LH7voYA26xu8'
    },
    // 8229 Endurance Auto Protection - M-F Drops Only - Ask for Cap
    opw: {
      r: 'https://www.zopistreo.com/BD7N3BM8/HK4JP96/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA-3T8m-FBs3Q',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1bG8OHfUmZ3AcAXejY_oKRjdE8ZVxa22m5HVUEUOgXWtEosBALsz3hIFhQF21uVAYQUnXyxmrlakl6-JX76wOznoXwsS_zraSyQQnnPXCRW2KQTCJ_cW1Jq4aDi_YeusiyrUmD13oS_8luhm9AnbqW7oQ3E64re9Uc99kZEP0SA-LcaRTnajZK67xDt44GPcz7dOTNoYaUZPs_S9GCiE6aAvl3NJDWlfFJZwJldIOg'
    },
    // 6193 ADT $100 Visa� Reward Card - Proof Req - Ask for Cap
    adt: {
      r: 'https://www.zopistreo.com/BD7N3BM8/CZ562T2/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA3EBJZhRGGWF',
      p: 'https://www.zopistreo.com/BD7N3BM8/CZ562T2/?__efq=m-SaKg_fSwE69ryStEa5gibmXwBGTubvpSOYafKMqXnVj8vMN7vhWn9YLBjS_EqJGqSR9FaAulA',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1eDZP2YfbfIclJ57Wr7PtYvbSTLfjiiGIUYYTxDEGNefEnUAuzPeEj3Sy0vAerPSvzL2O2zGm2VVMKlMDyICuNTzDMa7IImnb9QGGMxZ5ZXBicvadOaQxH3vm-CZDKLufxg9nnOi-0ssh6n80CP28OnLKzOcbSNCk1mHVGYk3lHjvtZet6ySrMmF5i0Ax6mPXB25K_kVMqA'
    },
    // 6273 First American Home Warranty CPL* - Email/Newsletter Only
    tip: {
      r: 'https://www.zopistreo.com/BD7N3BM8/D448PPL/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA1nkHoB5MZa0',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1d4NLs1u6coYSsNgFeXgq6G-pyXhG6e6Ps2JsD7qnncBElgAuzPeErAGDSQkE8P-G0aKLSzMORgrksdIOZuG1dkl3mm1YD0V7_KPHa6GIgfiJPXOm6PPpnG28YmAgLSRtfN3WMHZNRRruYtNgG8vj2-hxs5t1elXWlkl'
    },
    // 8787 Vehicle Protection USA - M-F Drops Only - Ask for Cap
    plo: {
      r: 'https://www.zopistreo.com/BD7N3BM8/JJRFMXZ/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA6OmdlZu1LlQ',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1TH0Q5c5h9cJ69JfubIS6k0rU-EOJOW-zga9-9DfZsseEnEAuzPeEvmrJ6MbxX79fF_xmxXE_UifcyB6tUS9iHcel4izPRDy__EYK5JiuhlEXIijNX4otaFtxm-3MZdKbKqiCysKzOvKObJpp94Sj3pYUKvD4aOzNAqfR0BrSBcPsI0RZyNtTuz0Ctp0ghoeKRUR5Q'
    },
    // 8808 
    fut: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/JKSL7DP/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA9HNS-Bly87y',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1TbAimLXoPEcd90BXHhwyW7enGefVtNEYXQKCtHYL0l5Ej0A4fMW2R8Vf1mBgy8-f-gMiJrcROQHapHR_YsiR_Esq3_ftPHUkUduQrQGfanIPRPve-9LD1DRRnwdkQWO'
    },
    // 5936 Empire Flooring - Promo 50% Off Sale
    emk: {
      r: 'https://www.zopistreo.com/BD7N3BM8/CHD91P1/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA_7NuhMaRPXW',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1Zo3F1WQhFODTNk243fBq05rCfn6Ascm47jDWm5OM9yEEnMAuzPeEgiu4Qsg9iwbzf2Q-YyH1DWLBAx99ur4ofX4kvRexvYztVHg-7IAXqvtKqbkL_UPpfLr8GP0OiWqi6GJGfo0oPmCcNkwkVUP8ozAYlcmiFl29zOGxD1aU1VzTTYkGaoI6dG8RKxAC53vPj1GEEv-'
    },
    // 8675 
    inc: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/JC7WPHZ/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA3yr6EXyzAL5',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1dvUC-LmcIMZyKQDZQVIDlw7quZddGafdXQtpoQLfRQwEncA4fMW2dxMRT1VTBBdbRFXAKuvx0EN2VTpKJ7jlrwrGpaJnMKxc94YNk2jLpJ9RwDDzM6cDV15qgUf5CAOdvird-sIr7FgwEAjK5DSrYWbS610cklT5rccnM9op88bYbhVwXaHlKrm-ZjRg1z76Y5259kN0GlRFA'
    },
    // 8887 Leaf Home Water Solutions - M-F Drops Only - Ask for Cap
    wao: {
      r: 'https://www.zopistreo.com/BD7N3BM8/JPQB1JN/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA1PjN1ch1S2Q',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1bTwpzdtjZIY9REo52DnuyDqm90RR8rWVi-_RV9TVDbjEm0AuzPeEshIwItkxKFclVBJ0Rjy9MJ4_oVVS-Y5-tVuM-XAX8d6jkrvjyyatVBjetRaHcOkO62kIGT26CbL4ck7a0EkYu_EU5mcftJln2eALptIcYTgHSwMjmrxn9UxrUpikHv7RRUk9Q73jW3q'
    },
    // 8870 GetFlexHeat
    ijv: {
      r: 'https://www.zopistreo.com/BD7N3BM8/JNWP12C/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA4ZZLM21OE2P',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1Rr-BtvXWV4n0jkQ8uN-uXoK6PFl4QnMZ2Za2wfxoUQnEnEAuzPeEmexXe5NqOeZ52C-257x93zx05UL8gAu-GF4zL06kmhzievWM8uaIc_gnjLWbqf_D95ALqOJx-NSquDpNRlLgooPq5J8j7u32StZePttWIbEu5Vld2o197rAfBDgKx8KaJWVMD3GqzWqyVOpWQ'
    },
    // 8814 
    gua: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/JL4XHSC/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAznVLhRRgLbq',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1UHKO3lbggNUgrtqtJ3jt4njl5au6Z4lgyfICFHAAz8VElIA4fMW2bGzzKisPZ490ioYfbANRrCM6F2EOQxZKDOyFXf7--H9vdeGNtvGds6Uk2SV7r79r5RFIiJHqWFFUfyV9PZK2atFzQCWJeZbPRMl8U4Y'
    },
    // 5620 TruGreen 50% Off - Sensitive IO Req - Ask for Cap
    tru: {
      r: 'https://www.zopistreo.com/BD7N3BM8/BXPFT55/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA3ayEOfllcz5',
      p: 'https://www.zopistreo.com/BD7N3BM8/BXPFT55/?__efq=Zt9OZSOiPiG2vXYBJCEryW6W_4CCkFuSpIAf9M7ZqWteXOg7wirrjuh_6VTXjhJ9DqJr4XNV2EE',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1Wd8nj_Ia_SlfV-QTV6JenZa6bHIzIp2k2Ee8FhxkJIeEm0AuzPeEvFOXU_8DHYr0jT20P5izmsv3EF_WEV92Sma7e6mMpuTCkn7wHge_fMHyITboZvirl4_5l4RMzgSlHSGBwohbNZ3sFrX3kIE2M8G5Qa6KZjTX3uT5nLU9IDsRx0kq5CHEWvU5rt5Cehw'
    },
    // 4055 Senior eharmony - Sensitive IO Req
    ear: {
      r: 'https://www.zopistreo.com/BD7N3BM8/86459BZ/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAzYisW4Ynu0S',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1YeEvPQE9THQiBiD0luIwU7AQVhlMDGCDZgPTFMQGG7WElAAuzPeEvuf1Q1MUYFrJPdEYYdJ6IaWiJUK1g3jh-OxTJoQ6iEzyCdGUiIoGu0ljNRI35WknpBLFR7lFZUKoRGhZDKVovjtDo_BtYHRRsuQ9A'
    },
    // 8340 Nutrisystem 50% Off and $99 for 28 Meals! - Returns
    nut: {
      r: 'https://www.zopistreo.com/BD7N3BM8/HQLNQZK/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA5EW7Kh4DzXI',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1T_6yymNs8rCzEYxU7dHtR7pQPMHDsaiyCGlNsuXEVLBEpUBALsz3hIwQHTSXrfquJx7doB9XlLELig2BtrtT-i-iGjWctaYUBiej02GLNTQbWCQwFCIXwIRji37U8W_JrffVQnQuqQwJK-M7Rt4NwRHqPqx3FBpq8pSSwtzViFXF_siJ8HvAvqPeHgbxZsvnipBn_oBAuGeXr3WNv0tJYoffOVtF3l5nL_joZ-SxtdfaNCOKhUq_-A'
    },
    // 7286 Timeshare Exit Strategies
    tik: {
      r: 'https://www.zopistreo.com/BD7N3BM8/FWC1M8M/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA-vR3SvuZNfv',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1ZMCIjchTcx77Hq-BBgBifWu-XVeZLEfUzqXVPJJGBniEk8AuzPeEv4YjIVRWUUmSZNbM7eiAqvCTU4IVRIDURzvThFRRljj3ksPDPrLjAgO4zDCvEA6FqwRfhU_rTzchhIWGZXYVytsWB0lpV1yYrVv'
    },
    // 7122 EXCL - Warby Parker* - Sensitive IO Req- Proof Req - Returns
    fub: {
      r: 'https://www.zopistreo.com/BD7N3BM8/FL78QK3/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA9HH4LnKQNZ2',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1cSr2qvAB9KS3kf3N7HH4Rf-HZs5itxtYnH-eAwWXhevEnMAuzPeEhDLvVeXdW28JagVJ1y6lQBKs7xbsVAzGTi8RjAn8_7bzkWEsfB5oJC6GnQEISCEydfwq6zqkADCY6fqaJednTx5ROiMsI8d5pOBNjJDEuo68GHdqnucVabGukLIQ2s3lybF25gxX2zocS3m2kgl'
    },
    // 8849 EXCL - Rate.com - HELOC - Ask for Cap
    mak: {
      r: 'https://www.zopistreo.com/BD7N3BM8/JMTJFKL/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA0PCwyw9FXbP',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1S8BK2copSwBViAw93JnLRBc9-gUCDmVBNYa3DX4cWppEnEAuzPeEtvRSWOK61169KeRaLNQGkZLiWZ9eWkdTREu3N7VtB32MAjkOb_6rFvQoWQhcQcsYU9DK-0YhNX-9DdHI_Yzu-e61_-L7zOvNmj8WNngniMeNY5aq6GH4SwJ4PcqWwvmqXtd3YmDhAF0COI9mA'
    },
    // 8322 Brinks Free Doorbell + Free Install - M-F Drops Only - Ask for Cap
    jnc: {
      r: 'https://www.zopistreo.com/BD7N3BM8/HPPNTPM/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA_koz1d0YCSn',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1WObKX6Y1RyyFT4v_Ukj3ejcZuOY-lUshcgpTRM2gnA2Em0AuzPeEvBqbKVk1_nszw0xWH4onJE05iDhuQ0jX_Xfcvksy-AidIGFBL0anIJV1V_KtE0_Nd2QRE2BR7m4ORtrcqcjBe0eLo8DwLn2yn9mLEdn3RiGRVDXMQWDkFgnzsYHqcg0zmjZ7Pd2NFv1'
    },
    // 7413 Timeshare Exit Quiz - Proof Req - Ask for Cap
    kap: {
      r: 'https://www.zopistreo.com/BD7N3BM8/G4MCSPQ/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA_bmsG4lryCB',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1WXu2_NpBlH_eQ641D96t9utvCDGPC51m5kxpmELaz1OEnkAuzPeEl3L7rmzoeUv360x4i_LvnWZ0zjRLvMcvqzkpBVroX4AgIYr9ETym40XtSYIKxYY_47c7RAaQzHWw_GhNnQBd0g7v67xU1VV1d3A9vJI49R4WkHjGaEx8tEyv-fVFUIMXLKlgQ7CNFzQUBa8Jzu6vT1SlxpY'
    },
    // 8951 EXCL - Credit Card - 0% Interest - Email/Newsletter -ET Only Ask for Cap ~
    cre: {
      r: 'https://www.zopistreo.com/BD7N3BM8/JSX6JMJ/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA6gz6zg_ITgC',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1e9mymO-nj6MLJ_7emWuWuFisDZ5l3yZUvwrEXFVGFS2EnEAuzPeEuVcmGgT4SorjcJkk9tlA_yGCCy5C4qKXW116JcyidYCC7RVAF0fI5DAo3OHAyPRJJH8rQYC5GTFwBYhDTOT6Hk80v6THVT0LK4BsUSG6UBnYQ28sPc-IYJWPY1xXve8jhk-q6FL9lcrPW2OpQ'
    },
    // 5990 CarShield Auto Warranty - Mon - Sat Drops Only - Ask for Cap
    cra: {
      r: 'https://www.zopistreo.com/BD7N3BM8/CL38PFR/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAwlVAWK-NK0E',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1eMIvVANk_cc_ups7-YUIPTog9Telj3OV833OSSlCJnFEnYAuzPeEoBGwgPM2tOJ3oyWXAWZvr9RPjaBYuH3uLDPn6Ey9kCzaSqgzw38ZUPXDBSRNSC7D-GDKzY9SAFhDO6W3-4rQn3Go0bATjUhXKrLZQ10ySexSfmYMv6R4g6QXPbbk9LgS2xAe6w2JV7nYk192MIpHCfs'
    },
    // 8511 Optima Tax Debt Relief - Proof Req - Ask for Cap
    deb: {
      r: 'https://www.zopistreo.com/BD7N3BM8/J345SSD/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA47ZPGZNLnBs',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1QJMV1zfl3Y6T2xdrkzGKHSIlj_lSDwZQ2BIk7ot3RdnEokBALsz3hIE5NoaBKsaCdxAW-ErJJQ4bl64IhVhRKhWIf6yR0QGqA2dPmKr1Z2cqtQHoX1BIZ0KGaQL7833V_g3VGg29tvEsLDddJeCfhWKQw3HhjdJqXPx6-9roPeD8-AHzbklj78YbD2Lox0q8H3dmVKSXXtQNEOU9MY3kH0mKv_sVexBF51iQaw'
    },
    // 8588 
    inz: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/J6X3TH5/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA2N-6qrCDqOM',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1faMx14EKxOjfqHdZeiDIYe66k6FvI0fIpiyA25ogH6rEm0AuzPeEhDVCiTzEIl-ymGHzqLOL0xltzCplD6tJtbPmKC7bpB2yX_buYfwQQmRvjxTuPIptkGG30XZtwiHA3ra5mH885jctIIB0gfJsx1Nk9ygGeK3cTqSb2M9-7CEzLHNr_dKKc6dspE-A5oo'
    },
    // 8058 Orangetheory Fitness
    ora: {
      r: 'https://www.zopistreo.com/BD7N3BM8/H8M3MFC/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAy121SvXrh_0',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1a2YSuxiPLZnSSPetIfuAnRbZk8XU13VPScy-WsQKOdYEm0AuzPeErzDsqCuBGPgP8GEPNZspehLILfV53VGl5bPNsT4Loyikr4k9F88O2FW6LU2Vcteb6V4wkHycqF0pxJJ_41KQoYXjVtCUodbr3qzamBSGP9dwXzZClkQCsUCIZkdXIxliNPXc_IQsUqC'
    },
    // 6019 AmericanHomeWarranty.net - Ask for Cap
    hom: {
      r: 'https://www.zopistreo.com/BD7N3BM8/CMHJBRD/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAybPRQPLID5t',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1Yu4G5P40A3HL1aP2V3SM_2XlyiQxbAvOszFylffwBcPEk8AuzPeEjryAXWK8cHvvY-6f3vaAm50KZWmmANBaMRqr4ty4Vglp5hxnx4MwK2jEfVNAOma3tMiipVLe-7N2_zPMcNBTnjYISSRC-gKPvM0'
    },
    // 8662 Energy Bill Program
    ene: {
      r: 'https://www.zopistreo.com/BD7N3BM8/JBKT7Z3/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAx2hKioZMLNS',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1WUDXrFVkeRSUYtSnOAJzy9GS78ECZ9z1Ui5p76CwtiDElcAuzPeEqD8bhIcsC3q_EI1hWyAfC9rl2MRBwydAX3zmmVii1Xk6GKDhjAx3qT4zaWWVbBppegRPt8zPEY6CtWE1EjTRSGXW6THtMDeTXTasXlQbY4iUm4'
    },
    // 4581 Vivint Free Install PLUS $50 Visa Gift Card - Mon-Fri Drops Only
    viv: {
      r: 'https://www.zopistreo.com/BD7N3BM8/946KZGB/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA-IAj0rJZ2jP',
      p: 'https://www.zopistreo.com/BD7N3BM8/946KZGB/?__efq=9Z-qg8FjAsoVOs59p8FUVe1C9iba15cxYrCx2b6FWAhH2FEEsn2XDWwuOcIdEiUkcH0R4m9cK-w',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1d-A1j1y3Gl6G6n9ixxuYACXHEUJ0IhB86xsGcDKfmiJEm0AuzPeEss-9mXj3f1Q9fjgFQG8ggReHcDpFArwGrHaJi6f4jjd9ma7m9zEz7nZGFBJGazZCWnG_2OjSasO5p7rYGr5BuIH6x9u4CLQir4pPqmj5K0fldpG5WMtQpsqL0krMO3SA7GFybm0rwXv'
    },
    // 6661 Ethos Term Life Ins - Proof Req - Ask for Cap
    eth: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/DRC3H96/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA1Dm8eB95fbj',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1UmJ9b9gbYWbEBPXZc_otRMzKzgDhUs3lhGOoDkjqsE8EnEAY2gYIvt7IWVVOH4HvIdiucxe0aJjVghEzE5WIz7gMPwaJAGiDk2Yxhx1XhGEfOr2RiV-BlcIoS6AULRwF9xAhUPqpqR_tZF_NuBePJnyJKmG8ER0wnNHoJisBTgM07opL0CP2482IaUi8sUIg9eNHw'
    },
    // lovely
    qaz: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/DRC3H96/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA1Dm8eB95fbj',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1UmJ9b9gbYWbEBPXZc_otRMzKzgDhUs3lhGOoDkjqsE8EnEAY2gYIvt7IWVVOH4HvIdiucxe0aJjVghEzE5WIz7gMPwaJAGiDk2Yxhx1XhGEfOr2RiV-BlcIoS6AULRwF9xAhUPqpqR_tZF_NuBePJnyJKmG8ER0wnNHoJisBTgM07opL0CP2482IaUi8sUIg9eNHw'
    },
    // 8496 EXCL - Total Debt Relief - Sensitive IO Req - Ask for Cap - PRIVATE
    lov: {
      r: 'https://www.zopistreo.com/BD7N3BM8/J2CBKR9/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA2C1xn_4Htp6',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1ZKP2DY-9N_sJ5owgnwQ23xh9uZ_ngXxKD_pcLfqGCA7EnIAuzPeEjujjsTSSpz2UNVb4cI5wsnZfFI7sG656egngHpft_jW-B5BUVOJvJjl_CmfmBThYpRMgNH9uepLkIXIhPIckQWFbQTozbS7r_EhW-iDA7rxFcAN4IMAx4Iht-2g1iJDbZ6zYo2zyIpy7-0opx0'
    },
    // 8476 Lull's Pillow Party Sale - 50% off Lull Mattresses + PILLOWS!
    lul: {
      r: 'https://www.zopistreo.com/BD7N3BM8/J1CJX35/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA9NRe3pjrnDu',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1VVN-fpzRl1rJ_zbuJ1g4NqiaRBb3vhPgw0DaHKQ_BHXEnMAuzPeErs6tKd9Pvqq-IlmbRSDUFbL7Pk0JOEGXiHXQJ-yvJb3gINZH8qqWSd5Ji0skOBsNUGu3mFkbT-hLYMfAz-dWzXAoHtq4xl8ghM1_AWNgRtDWHnG2A5GNL6nv0-Beqk82prmOCHBE7Gf53GDhluD'
    },
    // 8614 
    ame: {
      r: 'https://www.zopistreo.com/BD7N3BM8/J876SLX/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAynyVmWt7_1j',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1Zir8sbu7GjV6rzDGpcgKjKdjnSKqaJ9yo4Dbo9Sfv7zEnUAuzPeEli9EYHGguGYKar7Mu_fqeBZB5tXPCMfu1jQ5PkDjjtU39rcMKCnfoASACfIj7Yt6TzVuXdQne8DEFILYPi9amhohtyftSc9dJ9kJ4kjxng_r30dOv12agBpHSSqY5Toa-zVjDVR6DwmzS2XNiaRhhI'
    },
    // 9083 AARP - ET Only
    arp: {
      r: 'https://www.zopistreo.com/BD7N3BM8/K3GH5RN/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA8U3hgElAau1',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1Tp6ZWyYbhwd5UkVo4IRUn4Y1aBz6aXoMwWjoBU1ar22EnIAuzPeEqsu0oAkBTfLjpN8GK7KlnSC2XZudqInlmcfL2BDSGR4orre8PJxyd2gb6beZqjMMHKhaSA-mVcpOo4sidppvNOo4tCT4_0fdIzRu6HVyiLubvbskXeAMI6LbLLpLpAEmzypfB5o5bTiFAK-LUs'
    },
    // 8969 Native Hydrate Electrolyte Drink Mix - Proof Req
    nat: {
      r: 'https://www.zopistreo.com/BD7N3BM8/JTS6FWG/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA69TxylboH6C',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1QhUKqiZ4UybuJFOgnL-iew9_SJudO-0MNWXNTDL8QYTEmQAuzPeEnwkJKI29oYRb8N1i7uQKxdAXctdc62vVWcKMQgye9-kwEXJ_G4XwQsu7-PQ6XAVsn68FmTrePwpbYvmgxw7sy_EJj6XvQNXlhTHndJwcy7mGJV3DuZhhPf-prlHJ_PZ'
    },
    // 9033 - Freedom Debt Relief
    det: {
      r: 'https://www.zopistreo.com/BD7N3BM8/K11311B/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAyeL8rPYP_lf',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1eW9FpoGiCwvoqSiOFWPnr8FAF7rRHEAMp6oR1rDSnsVEnAAuzPeEvhU0X50hbCs_KTh3LGVHwtXmv4lkDm0CD9WaiYVCof2CCE3x7mlTM2pjfo5vy4DufgvYv8839BFQkQN5Lt6YmBDhCpS_37fWLrgabDa0nJ1sQ228ZAx9SyZYr3VR7TAL73Q85jefR98Gc42'
    },
    // 9036 - EXCL - CPC - Drive Safe Insure - Ask for cap - $2.970
    dri: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/K157M75/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAwWMm0KLrwrN',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1R6AV9OzFM8zbosYm8pz0-knzrWIKFCWy1jAEDn69IGgEnUAY2gYIg7PETUa39PKWEJWpNROkAAz8spNJW3EqzD7KKwnQw9lvI4tonmuAdhxFAUudEunrNHdV_yLI_yoj-uB-Y-Pqd4ROdMJqG4_ylhDubrca3NWDKZXi6eQtqMNnUNYnSC6l57hwKShomrA_szr4RVIqrA'
    },
    // 8673 - EXCL - CPC - Auto Insurance Connect - Ask for Cap - $2.550
    aic: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/JC54Z2Q/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA-NISWNiZN27',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1cKk9j0WE3-wQb8k8KvnTUd_MXIqMzaEQ5aCpU_la3lGEncAY2gYIjN6_PckdJtJ6fSTGbZrZ0JknrWDeggKndrysPhV8qCUMXnWFbyvlJbSxcyZNgmGJjJH4pQyT0Dx9ax0c8-SFm3_sIm8gudglKYGKx8kmfIDKhYnOgLx4-2lWwUJdK6ij3vrW-4zF6QHIdsvP1Qo2fI3Pw'
    },
    // 8724 - EXCL - CPC - Veteran Insurance Pros - $2.125
    viw: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/JFMZ1KP/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA3Jczmw4IeHa',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1SjOGnfcgVfMAWIzYhqyE0kKB88ij8GTs31BCkMWipwrEncAY2gYIjiT6svuyE2-tM9cUlMIdd5N9fBidc2QDdESC9mS4L-Ip5nZSkE3m09j-02PrzvD2COPy5PvW_i58ujQ_ft2JvyTajc3Fo1bB1EMa7jEoY7a6lDe9rJtBeBM7Hn8ys5LCwBoNjgP1jwHc8jm90xKNFr72w'
    },
    // 8586 BetterHelp Licensed Online Therapy - Proof Req - Ask for Cap $467.500
    lic: {
      r: 'https://www.zalkkweet.com/BDL9J672/J6SB41X/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA-tvkpuinZ_w',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1W7aL308_KxCNpqY7cfUIndJbD6JzN8JsoNIhC-CdtW_EnQAuzPeEnmd_rYyGaz4LvOu0KOuFrg-z2L65XZ-pm0jmhfrmbmhQiuF4uS7k4mCr5eM3UEBqmF6fwtae8ElzAle12XZHlhogD--jEMsC4n6LPIgwvxqz_ukzwMMScc2jrbzKUyeD88eoZW1xlDuSjHScr5C_Q'
    },
    // 9037 - EXCL - CPC - Auto Shield Now - Ask for Cap $2.125
    asp: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/K16LHXQ/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAwHDMeLS5d2z',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1V3YEHuWI7G0zAK9QoTU_RmJEqE4eCYO5wbKmng427MoEnEAuzPeEm3Q_KY8E0HbTpa47OlDn4b8PGO5RpT2IUluY-tXACtpQksh_9k_xa8lbFt9PDv_e1zRFXy3AeAmJBJ4g84TKYzhRv3AfKrfTr00jGi0fzekRJPsZ3n19Zo7RBeBYha-_MRSfOMdsg1p3EWCGQ'
    },
    // 8622 - EXCL - CPC - 2024 Insure Quiz - Ask for Cap $2.550
    qui: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/J8L9WHR/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA2iCJdSedIfG',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1fKLzWrGqrCTavyno_sB41ra-tdSvPotMOUUiWMk42aNEnYAuzPeEvvHQABG7NbWBYsLK1Igv4HcO_lOa7wpdhD_c4t4KeYJ0RA6VwvzPY6A_avduV27NVRCkfQNvcAbYlQDkA3gAVtX5yY1Vc7qtqzqeXE7x4qWERcPmLHALVG0DaewjUze696F8tOLtJ6iejZwCF3ALsw0'
    },
    // 8718 - CPV - Fidelity Life Insurance - M-F Drops Only $3.400
    fid: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/JFCLP63/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA5p1m-Z8UP2m',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1WcOJq6UAQfI4kTvFAi9TypR8hyQ-4i8o1P6fjR6uvRXEnEAuzPeEpxYkgcRe9zNf1ZervQ8uSQoTYOOZQApbUKHq-cUTrGTq6bT_yAC3ej86M4HiNalPcF2R--MC9_tZtYh97oKuo1X6fN9v3jh9eP6vQkYXzlJt5FceLqeaML1sbHXoe0YPs-B_ORFnJGzoLvcsA'
    },
    // 8617 CPC - West Shore Bathroom Remodeling - Proof Req - Ask for Cap $1.700
    bha: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/J8CCGSQ/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA4UThr5PFaIy',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1dlKaEm2jd4G65xhnZylKblPH_LAKlOLLMOS7fZ9T1AHEnMAuzPeEsbTJKve-udVF9PFkLaU0CIif_GH2UG4C_cLw5aEefThw0-tuNJBh1y6w3zujKXFK_y9I9bPuw_Ht_uidI_NiQ6WK3H7OuyHLmSU9YiK_3JNNVnAZy3MsXI5XzSDkFb_wadPxlh9GEgghkaL9mq_'
    },
    // 8485 CPC - Life Loans - Ask for Cap $1.700
    los: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/J1S2TNL/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA5i9NgBjPw1e',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1bFOjNjazMexxysUnwICOG7LBycZC7QiX0-JYceXm7IMEnEAuzPeEipBXGTMETokMDbEz8BEJIjgi4cAhKAMw3ClxjEd7izlVWHewNx15_IvgcMR2SSD6dEuIuVMmXNEmuFhO1YeZEmzSIcqV3NBi1p1nHhhlQ3TWCUqFpt3GEGN5pB3C1uB4PXuaqu-xixA2RdCwA'
    },
    // 8621 CPC - American Auto Insured - Ask for Cap $2.550
    amc: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/J8JX1R6/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAzkEsPSIB2ts',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1b1GwkQ0pg5ocFzzgExN9jUjjT_elPr5bECZNReZuXmSEncAuzPeEi6Iq_jAOQ9byT6aQV4pTwfZJp8irrtLqAUDiTntWYWvI75u0ftPf12Msh6lZ-2gGYZ5hgEww6mqk4kHls_NT87wzGdxpaZy6WrFmn6c98Mb6dj7ncKaz4-UOb1Q9Yyh91630uCivBfEWMz11aOSuT2j7Q'
    },
    // 8789 CPC - Progressive Loans - Ask for Cap $1.275
    loa: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/JJW7FF6/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA8m-q5L1bg3s',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1aRliAApTa6DLKZ7iXaefr7LF8MerPdqpguPV4TiPGzAEnEAuzPeEqZoA75Z3AT9-B7SDCzO_hcauRiH64qTfo8UrIZVXEAr6Jm3XrB2St25qEbBrDaBpNlMBXHdQt7MzClTFdDkFGXaK5dsx_44I8FjFLnUImUYvfpcqHnpW9XtqO3tdDMDWJDJfErhzFYgDJdObA'
    },
    // 8791 CPC - American Loans - Ask for Cap $1.700 daniel+162585@aguara.com.ar
    nex: {
      r: 'https://www.zalkkweet.com/BDL9J672/JK116WD/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866aV5gI69107U',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1VXdaDPAq3CULszItqAdyx-9SJ50SX2Ms08lv_tHYRl5EnAAuzPeEoAOzbWNyKhCTNC_OfNO1H25Kh7Mq02lmiNQreVuAPCIgPBePBNicSu5PIUKECOOX7T8LaNdu6oqxqunc_zK30S8ouqeMa223PKGhpAWR7uWFQDDLtTeK1yEV8NxQY6lpUJbvFLBQkkJiK7R'
    },
    // 8674 CPC - Car Insurance Survey - Ask for Cap $2.550 
    inp: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/JC6HSRC/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA_g0fGKGrUum',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1aUr5yMgP-ec9MM0xUETAy0iglIAxn52XBXFrW-oqDn0EncAuzPeEpa_rHT46Q-LX-H5gOBnMYA4Co7jyGjY3r_Bn44bQ5VZ1b03hQ1M1-gks9S4ay4_2LrD0s4exLAkNj10lQMhAD-zIgKYOYEGRXpEdGeyVxD8mzHj3z5CRW037YOUj7OaU33QPidfTMtd5UMgC4gC8ReORw'
    },
    // 7667 National Debt Relief CPM - Proof Req daniel+162111@aguara.com.ar
    nmk: {
      r: 'https://www.zalkkweet.com/BCSQZXDD/GK847MZ/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA5gpZax1GydN',
      p: 'https://www.zalkkweet.com/BCSQZXDD/GK847MZ/?__efq=EHofFgjJ9fhvrKq1pOxVmZlixbkYJUQwhwev-h_gDV9uH5d7K4c3-O2Utii_B8Vc1SbCckXNhX0',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1bNicultx2ntFELScffpTzTu4qRny-XRtkPWLnGhSfFaEnEAuzPeEv1p1G8c8rHzAUvK8eV0APyr7fFnz02Ienmg-hKJ16rWCqxsGYAV6jlCFXANqqoytRt7BZrKDIAav97mY7K2hhByF8U6OAk6DE3mlyOdcug-3sghnp4QbP1f6Su_EMdHZm2c0yizJKMWLtwtwg'
    },
    // 9035 CPC - Quick Auto Coverage - Ask for cap $2.550 
    qik: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/K13SQGJ/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA6qULiuhL-AE',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1R61BG5Lx6v23lvq_KzkuLj1rlQr1b583z6xWXTiYzzmEnUAuzPeEtglgjtjEL8lSSBIweAlf-qhgIL31vxh2XbEjre-wMWIEy2ck4A7srPFgrCtgaKoSBFq2FettRoDisQQms2c4A86vXo3KEeNGTVn34zm-cr5fnoblPKuLG4wGotetahRfPD41XwMnjJ-oYIc-jgaeAI'
    },
    // 8970 CPC - 2025 Personal Loans - Ask for Cap $1.275 
    noa: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/JTTKBM3/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAzT2O3b4uNE1',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1ccHs-1acZcFBf4o6tELjj1dE7kOz1xs2rg5nuUGLVaCEnEAuzPeEkD0-UVKUxCdeMFtQBusboq-S8gMwN__qGqMMvTytbK7AEBN2BXwCQt8swmpVPHI0iJane__gLl1jGUM176xdBSxeCkRuw-DzCo0k8pKpjkpawjdpmwxvCWJwl8InFksKddXF0JFkJUXN59QFQ'
    },
    // 8541 Christian Matches CPC - Proof Req - Ask for Cap $1.063 
    mat: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/J4KSBWL/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA1Wy5fNR41uF',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1Uy6a49mn_BAOs2mE274Eo4z9jAHA9jgeID4VYM8tVGkElQAuzPeEs5wzV0exuBVUIcN1GcHQsMym1DJt8XbMgMd4q_QFz55oHPDUgXfmbBWu1jRNlpIfLkNnrICHtGwR7Uixe0anAAy4z-kDHWgGuV0F_6dev4'
    },
    // 9038 CPC - Secure Home Policy $1.275
    sec: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/K181DNC/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA1lCXE-vhnin',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1ZUHPtetUL9D8wrjA28-zBBgs8w1ZyrXW5BITS1XvGmUEnMAuzPeEm1yy6GZFnaRpGOhRjgOIGPH79wekbFGPb-sFD1NQWLAxgbfQGS48kO8Nv0mlagBI96C7lhm2Tek4SblFdsDwCtXXH6Y-sf48TUaioWuwUSu8nGiaKwA-ly2akX1fyUTwOpgZnmx0f0yZO0z7pMW'
    },
    // 9039 CPC - Myhomecovered - Ask for Cap $2.125
    myh: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/K19D9DZ/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA4WnBOWOo1iQ',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1YFKdbB9xqMGwxf0gVkzmlJ0UKjawvSD9R-VnjQJZOiZEnMAuzPeEgTrmwx9xGP3nQnzIK52eGUdViU3TsoaQcjX1uYlGlGSXUH3dd8tv13qE7-yflP1BsWAQXj_ktceh_JtQx3G3ZWs6L2O25NZMoT_FkspCQ9KgUOrYWOuM7al2szWSgz6QEkkvAwV2oQiKP5QL10e'
    },
    // 8699 CPC - Best Auto Premiums - Ask for Cap $1.060
    bap: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/JDF7X6J/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA8KJZeYPO5mz',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1XBcotkeVgdIOpVkI7NQnjcHkGJrskT8UhEzoPuVc1YyEncAuzPeEubcC99-92JpwMlb1PDBi9Mrjk0QYATvcbClDTtB60XdIZW1mXOulMhE8B61SrCmpU0fNizq3osgmT1gNUIi7HWbo1SXRuvw9fsi7meNa1o2Fi6yqg1mBLHQR5sHR2V1GU88u9t6dLAHlvIsRQYZrKq8oA'
    },
    // 8700 CPC - Auto Coverage Savings - Ask for Cap $1.060
    acs: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/JDGLRX5/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA_T31aM5-ys4',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1bdja2YJlZASUBpiP8III2JuqOmvvpqj-W_0kXoTh8GtEncAuzPeEso43BKeT92dI3LQDeRoBWZlK_k_BTQHT6wDIi8V4-blOEeywNWn6_9giwJw27YCpYwPVSQ0k7RJDjQHaiM5e7BGUu7zJHZ1Ft3MGoRu3trA8LdMJv2GQ1Hg_vDbIlsqXyirWL1kQfu16UOJq4sj_4glpQ'
    },
    // 8972 CPC - National-Loans Personal Loan - Ask for Cap $1.275
    dos: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/JTZC449/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA9ROlQRsGceM',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1SIaOWPHWKPBrbADYi4LaUaX9c_eP8gUbevuLcr8LzhmEnEAuzPeEk-WUsxfRgrRop0-iqwYOjMjpi__VpkrKUI_y0jz-b4YAafoTxr5Y-cDhQw9iEmuMSbtiS-EeVkmHZn7u0Q4GF9ixgbCxaijzVineDfE8-kYBCJTOx1WQPaCvmgDZcwdfe6muaZyB02m3XPPVA'
    },
    // 8725 CPC Veteran Insure Now $2.125
    vin: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/JFPBWBB/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA0nfCj-GDRAi',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1VC3w4kiHhT3cYphJrzUbl6LZkk6OdPfu1nDedzQfhBWEncAuzPeEqteC4y3EHvT_450ty-sg14eD_UZUseu_e9vhd4VVMFULA7WxrW08Y4g3dsqdwcW9t6wkLVk0e63YafYjuC0sAFY4BjKHClEASH1Ewdj-E5h7kdJ7X4AT0phy5eb5sIqLCvQ35S4gWXZHoi8N4w3uEtFdg'
    },
    // 8727 CPC - Funding For Any Credit - Ask for Cap $1.700 daniel+162585@aguara.com.ar
    ffa: {
      r: 'https://www.zalkkweet.com/BDL9J672/JFS4MRJ/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA3xiKAVs1u8l',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1avNWvFzzoNIUfEHrJpDmYFplehU4R4J1scfi93UKHqwEnEAuzPeEniOiVC-bWSbJR6M-kce15x776r0rHdzMOSIxSxzEiZ59Nr5turEGHuq8xdyyqcNchXhY2aixIQWjGnekzHXObIBhYvmAOVNdlJoOkCT4nFAyiz96OaE8PnR6axkhtdMkGmG4BcQI6xBmK-dJA'
    },
    // 8726 CPC - One Stop Loan Spot - Ask for Cap $1.700 daniel+162585@aguara.com.ar
    osl: {
      r: 'https://www.zalkkweet.com/BDL9J672/JFQPR2X/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA19DtLCFQVX0',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1VC3w4kiHhT3cYphJrzUbl6LZkk6OdPfu1nDedzQfhBWEncAuzPeEqteC4y3EHvT_450ty-sg14eD_UZUseu_e9vhd4VVMFULA7WxrW08Y4g3dsqdwcW9t6wkLVk0e63YafYjuC0sAFY4BjKHClEASH1Ewdj-E5h7kdJ7X4AT0phy5eb5sIqLCvQ35S4gWXZHoi8N4w3uEtFdg'
    },
    // 9017 CPC - Healthcare.com Affordable Care Act - Mon-Wed Drops Only - Ask for Cap $0.850
    jel: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/JZ6ST7L/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866NTsoJlnm1Rfygw2UZ-wt26xmQmK_wcAO',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1UrbzOcBVsp5kNQMKSqbV6JvMh3552Y9UMQX7rE-u1BeEnMAuzPeEr-7OhEtHYik0yXckt_hPteewEoWuUxmdwjKIXCEhfKIXvmLpe230Tt5-irab3XuhtI-S-xUAvTQ1Np-R0Jw5DoF0__Phztt6lWZg4qlMkR6EthHD8ZL8JATmAt4IFyod6H3QhNtvxarIZ1dvUKK'
    },
    // 9026 CPC - Credit Repair - Lexington Law - M - F Drops Only - Proof Req - Ask for Cap $0.800
    xed: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/JZMBRT3/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA8EugCy8_r1w',
      p: 'https://www.zalkkweet.com/BD7N3BM8/JZMBRT3/?__efq=-VHt_PJXYKLuHwwPwVuU8v_GIk9PVT5hD_aUVbZS3V1F-noyvapukkPLFbQWrowX7hJ5tvZun9I',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1WsN974-k5HL_Ie8yst3axvCQTGzYjKRu9bJvC3YlFCOEnQAuzPeEj7N91--pMRj999JwS4gKGGeFBXgD0LyidPJvRKe6Ly-PEkZwMOBjttFkRIcehEP4hVSQgoVDRd9Kt2mdRx_5uEcKgck_GneFBXGgyvaSt_lkTzVo8XN9mPav5Helspz8Ka9Zr3KWebKFOpIwj_4rA'
    },
    // 9121 Warby Parker CPC - Proof Req - Ask for Cap $1.530
    war: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/K5C8PQQ/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA9z5nP64eOu8',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1SqzIFaEF1W2e2PlyC7bKOCPcQghQtoGEu-IuWCpxFNPEnQAuzPeEiX_xScWUM1KNgrUIj9_2Embdsy92AvB9UxhE4z65cUjArKZ3AKYxB5Tz1Rt5KjBHIBymVTUuGflisK88SUVitktsYR5Eibbeuyj804bx68tFaoxGtqYApdiyQd2LV78VHuIvc2VpHvgx0iymrT0yA'
    },
    // 9036 CPC - Drive Safe Insure - Ask for cap $2.550 daniel+162111@aguara.com.ar
    sdf: {
      r: 'https://www.zalkkweet.com/BCSQZXDD/K157M75/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAwWMm0KLrwrN',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1WuZNUBJGGZMfWtbm2cMK_iSv4V2ifLHe9eTYXtY3uybEnUAuzPeEtQ-vT_RUZRGzxAvJXdzsDBtEkD1jkB0LZB3w3YGN6NqINt1-3pbDMX2UZiJuZu_-1C4tl9KS5A3LuZRFzVGOT99aiaK6xKnasFTRb0yMN3U5ePIESeQFEuBwDvTYy18SLx_bWPdwtiAEqb99Ar8i_Q'
    },
    // 8724 CPC - Veteran Insurance Pros $2.125 daniel+162111@aguara.com.ar
    fkl: {
      r: 'https://www.zalkkweet.com/BCSQZXDD/JFMZ1KP/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA3Jczmw4IeHa',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1ZZqAKpjDgfAuEH6AIED4aPZCMxhiOsuaAbQOS5wFr7REncAuzPeEotaNmxsmSF2Rqh3zUo-fTabQGcuRt-c60u3zzxK8atuqLGJlWex0M-MqbRL0CexYmqQ5zFMeWfTHLeHqPPwdzryExMADeLtl_yVe4VNije1x--OUDsETdq21RZkPPEGWLqOxWgqmSR02g5-WCwVml27nA'
    },
    // 9035 CPC - Quick Auto Coverage - Ask for cap $2.550 daniel+162111@aguara.com.ar
    qac: {
      r: 'https://www.zalkkweet.com/BCSQZXDD/K13SQGJ/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA6qULiuhL-AE',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1UTOX0YFBR1uX9vTh2e3-lyFRU4LU8AdOLo6fhN_3F9GEnQAuzPeEtNqbymGz3OIzs7v1UiaKvVJLghl8y2BfQezFvOaM60A2V8HDkod04SVkahg1RvtYrb53XJKlrUOhmXjAVvc1dPFkPaKYA5FuHabHd3qDOFKAEGXkkjX776P8G4kaqggeybzZ6oFTnFklZQ-a_7gUg'
    },
    // 8675 CPC - Veteran Insurance Discounts - Auto - Ask for Cap $2.125 daniel+162111@aguara.com.ar
    vid: {
      r: 'https://www.zalkkweet.com/BCSQZXDD/JC7WPHZ/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA-tF28LvbnE-',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1ZJ8luULGhBIo1qdd5dVwOqC8U7MU3KNXbwxzE6HR-5QEncAuzPeEqUDNXh4jJdBAa6FRxqBi6OdirbyToIlCi6xABnwgT2SWNmTbfXO_yeXozqrWGLJ6PlWiTZpYAUMamODtE55S5xlJ_gFoq1W3vQSQzr7-GyKkl171wxqlSilIjzJaivXBxdbMBvxDuLClWHX0Avw_HFulg'
    },
    // 9037 CPC - Auto Shield Now - Ask for Cap $2.125 daniel+162111@aguara.com.ar
    asn: {
      r: 'https://www.zalkkweet.com/BCSQZXDD/K16LHXQ/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAwHDMeLS5d2z',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1dGVbUvJ9IXfW1lSOk8oPukpIzsLy3UpMP3n5Nn3z0tnEnEAuzPeEoiNhOeKwv1mBGxONpAFMZMZq12AqPj0FrCfdyk-IcIg6nYxI_0OSpuwDewnfY8lQNECSnB7nxrQj3jK-XJk_TZsGuVYLW1SWFTI5DfZ-5-7qRoRFmrwqbpRyUnZDnxp3tZYByvzeIqv0SEyrg'
    },
    // 9039 CPC - Myhomecovered - Ask for Cap $2.125 daniel+162111@aguara.com.ar
    mym: {
      r: 'https://www.zalkkweet.com/BCSQZXDD/K19D9DZ/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA4WnBOWOo1iQ',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1bZd6-UDENV3nZL_JMg4sK3Np7Ld_4WSnZEeDk1-WFN_EnMAuzPeEkLqpIZSnztDk-Srz955tYuBnLBZ8v9h_fDjjHktknUvv0F5B2d1IFZzHYs4vVP3rEQKhWmiNXUhHTMgK7qwn5dok6zIb19_1HIfryOlULZGgJMuSWnCcX_YvbffQ5X2FNUqvFNFM20zVS99OhK4'
    },
    // 8725 CPC Veteran Insure Now $2.125 daniel+162111@aguara.com.ar
    ivw: {
      r: 'https://www.zalkkweet.com/BCSQZXDD/JFPBWBB/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA0nfCj-GDRAi',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1X-lozl8_nHcuCSFjBysisMa1ySaTzpWIc9v0Aa83lJQEncAuzPeEh_7dUgQK753Hgz9obMqf_PHbjcRyDZ-ZbTM6XPYo6J0U9b9d7oPGXlMOErFP1W2yC-GOfdgMK5SyXfzpZNcArfUyTlWtWNOF_MMmSFdNSGJyGd7O-WJyETQU0lZqfqs7pbCGdP2k9uPuU_MSeOMaD1hQg'
    },
    // 9038 CPC - Secure Home Policy - Ask for Cap $1.275 daniel+162111@aguara.com.ar
    shp: {
      r: 'https://www.zalkkweet.com/BCSQZXDD/K181DNC/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA1lCXE-vhnin',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1VMa_3Y32g6HjbP5Z-5bZ0uZ0rJMyWSUIJLbFdX7vZv_EnMAuzPeEgAdRJvDYdZ3Cu8LHgY-a4uF_6xc6ZD0wnJxm2tHa7leScctHoprzwtkcghVUGYRZrKahOTvmekA3KW0XgorwwEE4jvOKOMqAupuUbBGHS2cvA_fo_iqJoFOYMJCGt992XlHU0c7viKllomJ0YRE'
    },
    // 9171  StopIRSDebt CPV - Mon - Fri Drops Only - Ask for Cap $1.913 
    sid: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/K7SNWK4/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA9BYroOt-f8s',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1UydckJ3x-bm2YGih2kpukwVqkd9BdWzvQh5WlrzNd6GEpYBALsz3hLNFjb7msg2BYiVF3QunLA8XNezy9bIGl99NgyLuStcMC_KNiOMf06Wegwt8LGRhySEcIKrEemmlEICMF1lyEFaASs3KXRhOinzuisWMwzjWechWlcKcLgg0tvW0sxts4keGwgZr831tSHho-wy6DmNenky3AqDaaoNpp6RvRZGVWG-K6juvY4XWWn2fvcIBxbG'
    },
    // 8886  Liz Buys Houses - Ask for Cap $38.250 
    buz: {
      r: 'https://www.zalkkweet.com/BD7N3BM8/JPNX4S3/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uAzwYIxux0Lml',
      u: 'https://www.zalkkweet.com/integration/unsub1/?_redir=CiUAgbOb1fK0_mgHG8S6EPp16_lg2Ax0EKNORz5Af46wKJ1VIzFDEnQAuzPeEg4vmL52Wp3JCvMlq0JMj0ubt8hCiGrcrW6-2kXil6_4sQRFKyRSCs8YGARHmS6NTPpk53v8QE9GxzMGxDSChIGvmj2AznnEmQZPSDrbu4mkOOIVN98Wetil0Mlwv8OcZSHB9mfKfHrzxB4ZgvJ3Vg'
    },
    // 4996  Annuities - M-F drops only - Ask for cap $127.500 
    ann: {
      r: 'https://www.zopistreo.com/BD7N3BM8/9SQWKW9/?__efq=CaNag-E1snVXb2r39UTFOkxlBQvkq866gSxgfULNnOOPsvltxZ6uA4P1guvXRPeH',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1Whbxyt_tFnoNxqeBOn16UOWwoh1b10yHZykkdlTkak0EmcAuzPeEtg34U_y3y5ZIybYhB9cFxP1tbzbuTft_YACSmAiuoqoCIQZyNY0xPLhyM3WNYpQOpdEgrO4I419f531qSjq-qJ1jrsuOQicPLJYBpI-wMps2l40yWlJiaW3h7Oxhdv70vqq'
    },
    // 8511 Optima Tax Debt Relief - Proof Req - Ask for Cap YAHOO
    ouy: {
      r: 'https://www.zopistreo.com/BD7N3BM8/J345SSD/?__efq=_0xfj3Ez0MXUfdnyXcRxbqsHJFiDpByv7K6ubsK-JEnT-9m8XfyhOh_8zBIH9uum',
      u: 'https://www.zopistreo.com/integration/unsub1/?_redir=CiUAgbOb1cIXm9bci0kquUkjEd1_vWUvYJixI7GxY7WL7utQzh2kEokBANTS2Wk_NuDSlmobpF2-f1CZMX81LR_KVzVjJAYsowvJFJJH1zD7YFs2eChNG5lAdGqic04yDDpXqxj6lHPgkBbCnpBVsIaZDAGNze0FjpMZ7eBSkbLZre2QZQgVRwiqg51-2PLoSrHjC7oK-IYyOvqq0Cbbnc48M9ITwETpQ5gu1ek6o_vJUTI'
    },
  };

  
      // Verificar si el valor de "a" existe en las redirecciones definidas
      if (redirects[a]) {
        // Si "b" no est� definido, asumir valor 'r' por defecto
        const redirectUrl = redirects[a][b || 'r'];
        if (!redirectUrl) {
          console.error(`No se encontro la URL para el valor 'b': ${b}`);
          return res.status(404).send('No se encontro la redirección solicitada.');
        }
  
        // Obtener par�metros 'sub1', 'sub2', ..., 'sub5'
        const subParams = new URLSearchParams();
        for (let i = 1; i <= 5; i++) {
          const subValue = req.query[`sub${i}`];
          if (subValue) {
            subParams.append(`sub${i}`, subValue);
          }
        }
  
        // Construir la URL final con los par�metros 'sub1' y 'sub2'
        const subParamsString = subParams.toString();
        const finalUrl = subParamsString
          ? redirectUrl.includes('?')
            ? `${redirectUrl}&${subParamsString}`
            : `${redirectUrl}?${subParamsString}`
          : redirectUrl;
  
        // Redirigir a la URL correspondiente
        console.log('[goto] Redirigiendo a', finalUrl);
        return res.redirect(302, finalUrl);
      }
  
      // Si no se encuentra el valor "a" en las redirecciones
      console.error(`No se encontro el prefijo "a": ${a}`);
      return res.status(404).send('Redirección no encontrada.');
  
    } catch (error) {
      console.error('Error en la ejecución de la función:', error);
      return res.status(500).send('Error interno del servidor');
    }
  };

// recordOpenEvent ahora está en `api/tracker.js`

// async function saveToGoogleSheet(sub1, sub2) {
//   const auth = new google.auth.GoogleAuth({
//     credentials: JSON.parse(process.env.GOOGLE_CREDENTIALS),
//     scopes: ['https://www.googleapis.com/auth/spreadsheets'],
//   });

//   const sheets = google.sheets({ version: 'v4', auth });

//   const spreadsheetId = '13DOiuvknZoHrUuHmEjMEtq5fMaazHoASY7XBIn939DA';

//   const range = 'trackingsub!A1:B';

//   const values = [[sub1, sub2]];

//   const resource = {
//     values,
//   };

//   try {
//     const response = await sheets.spreadsheets.values.append({
//       spreadsheetId,
//       range,
//       valueInputOption: 'RAW', 
//       resource,
//     });

//     console.log('Datos guardados en Google Sheets:', response.data);
//   } catch (error) {
//     console.error('Error al guardar en Google Sheets:', error);
//   }
// }