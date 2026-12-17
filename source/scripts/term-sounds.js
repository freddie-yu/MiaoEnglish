'use strict';
// Teach the spelling groups of the selected targets. General American audio follows the existing chart.
Object.assign(spellMap,{
  quiet:'qu:k+w i:aɪ e:ə t:t',twenty:'t:t w:w e:e n:n t:t y:i',monday:'m:m o:ʌ n:n d:d ay:eɪ',
  classroom:'c:k l:l a:æ ss:s r:r oo:uː m:m',sports:'s:s p:p or:ɔːr t:t s:s',field:'f:f ie:iː l:l d:d',library:'l:l i:aɪ b:b r:r ar:er y:i',hall:'h:h a:ɔː ll:l',
  computer:'c:k o:ə m:m p:p u:j+uː t:t̬ er:ɚ',room:'r:r oo:uː m:m',art:'ar:ɑːr t:t',school:'s:s ch:k oo:uː l:l',building:'b:b ui:ɪ l:l d:d i:ɪ ng:ŋ',bamboo:'b:b a:æ m:m b:b oo:uː',
  lovely:'l:l o:ʌ v:v e:- l:l y:i',polite:'p:p o:ə l:l i:aɪ t:t e:-',helpful:'h:h e:e l:l p:p f:f u:ə l:l',interesting:'i:ɪ n:n t:t e:ə r:r e:e s:s t:t i:ɪ ng:ŋ',
  different:'d:d i:ɪ ff:f e:ə r:r e:ə n:n t:t',great:'g:g r:r ea:eɪ t:t',often:'o:ɑː f:f t:- e:ə n:n',always:'al:ɔː+l w:w ay:eɪ s:z',
  panda:'p:p a:æ n:n d:d a:ə',monkey:'m:m o:ʌ n:ŋ k:k ey:i',elephant:'e:e l:l e:ə ph:f a:ə n:n t:t',family:'f:f a:æ m:m i:ə l:l y:i',
  polar:'p:p o:oʊ l:l ar:ɚ',hometown:'h:h o:oʊ m:m e:- t:t ow:aʊ n:n',tail:'t:t ai:eɪ l:l',warm:'w:w ar:ɔːr m:m',
  invitation:'i:ɪ n:n v:v i:ə t:t a:eɪ ti:ʃ o:ə n:n',party:'p:p ar:ɑːr t:t̬ y:i',activity:'a:æ c:k t:t i:ɪ v:v i:ə t:t̬ y:i',share:'sh:ʃ are:er',cake:'c:k a:eɪ k:k e:-',
  letter:'l:l e:e tt:t̬ er:ɚ',noodles:'n:n oo:uː d:d le:ə+l s:z',tradition:'t:t r:r a:ə d:d i:ɪ ti:ʃ o:ə n:n',
  park:'p:p ar:ɑːr k:k',bakery:'b:b a:eɪ k:k er:ɚ y:i',museum:'m:m u:j+uː s:z e:iː u:ə m:m',bridge:'b:b r:r i:ɪ dge:dʒ',
  neighbourhood:'n:n eigh:eɪ b:b our:ɚ h:h oo:ʊ d:d',cinema:'c:s i:ɪ n:n e:ə m:m a:ə',supermarket:'s:s u:uː p:p er:ɚ m:m ar:ɑːr k:k e:ə t:t',shop:'sh:ʃ o:ɑː p:p',
  autumn:'au:ɑː t:t̬ u:ə m:m n:-',farm:'f:f ar:ɑːr m:m',leaf:'l:l ea:iː f:f',fly:'f:f l:l y:aɪ',south:'s:s ou:aʊ th:θ',
  fruit:'f:f r:r ui:uː t:t',tree:'t:t r:r ee:iː',sky:'s:s k:k y:aɪ',
  breakfast:'b:b r:r ea:e k:k f:f a:ə s:s t:t',porridge:'p:p orr:ɔːr i:ɪ dge:dʒ',banana:'b:b a:ə n:n a:æ n:n a:ə',juice:'j:dʒ ui:uː ce:s',menu:'m:m e:e n:n u:j+uː',twice:'t:t w:w i:aɪ ce:s',week:'w:w ee:iː k:k',
  honest:'h:- o:ɑː n:n e:ɪ s:s t:t',tell:'t:t e:e ll:l',truth:'t:t r:r u:uː th:θ',keep:'k:k ee:iː p:p',word:'w:w or:ɝː d:d',give:'g:g i:ɪ v:v e:-',it:'i:ɪ t:t',back:'b:b a:æ ck:k',
  trust:'t:t r:r u:ʌ s:s t:t',empty:'e:e m:m p:p t:t y:i',seed:'s:s ee:iː d:d',pot:'p:p o:ɑː t:t',
  time:'t:t i:aɪ m:m e:-',hour:'h:- our:aʊr',hand:'h:h a:æ n:n d:d',minute:'m:m i:ɪ n:n u:ɪ t:t e:-',seven:'s:s e:e v:v e:ə n:n',oclock:'o:ə c:k l:l o:ɑː ck:k',
  half:'h:h a:æ l:- f:f',past:'p:p a:æ s:s t:t',eleven:'e:ɪ l:l e:e v:v e:ə n:n',ten:'t:t e:e n:n',to:'t:t o:ə',four:'f:f our:ɔːr',evening:'e:iː v:v e:- n:n i:ɪ ng:ŋ',night:'n:n igh:aɪ t:t',
  sunny:'s:s u:ʌ nn:n y:i',rainy:'r:r ai:eɪ n:n y:i',cloudy:'c:k l:l ou:aʊ d:d y:i',windy:'w:w i:ɪ n:n d:d y:i',snowy:'s:s n:n ow:oʊ y:i',weather:'w:w ea:e th:ð er:ɚ',report:'r:r e:ɪ p:p or:ɔːr t:t',degree:'d:d e:ɪ g:g r:r ee:iː',
  one:'o:w+ʌ n:n e:-',two:'t:t w:- o:uː',ducks:'d:d u:ʌ ck:k s:s',three:'th:θ r:r ee:iː',stars:'s:s t:t ar:ɑːr s:z',eggs:'e:e gg:g s:z',
  jump:'j:dʒ u:ʌ m:m p:p',swim:'s:s w:w i:ɪ m:m',run:'r:r u:ʌ n:n',walk:'w:w a:ɔː l:- k:k',under:'u:ʌ n:n d:d er:ɚ',by:'b:b y:aɪ',i:'i:aɪ',like:'l:l i:aɪ k:k e:-',
  sleepy:'s:s l:l ee:iː p:p y:i',happy:'h:h a:æ pp:p y:i',hungry:'h:h u:ʌ n:ŋ g:g r:r y:i',sad:'s:s a:æ d:d',your:'y:j our:ɔːr',our:'our:aʊr',small:'s:s m:m a:ɔː ll:l'
});
Object.assign(stressed,{
 quiet:'ˈkwaɪ.ət',twenty:'ˈtwen.ti',monday:'ˈmʌn.deɪ',classroom:'ˈklæs.ruːm',library:'ˈlaɪ.brer.i',computer:'kəmˈpjuː.t̬ɚ',building:'ˈbɪl.dɪŋ',bamboo:'bæmˈbuː',lovely:'ˈlʌv.li',polite:'pəˈlaɪt',helpful:'ˈhelp.fəl',interesting:'ˈɪn.tə.res.tɪŋ',different:'ˈdɪf.ə.rənt',great:'greɪt',often:'ˈɑː.fən',always:'ˈɔːl.weɪz',panda:'ˈpæn.də',monkey:'ˈmʌŋ.ki',elephant:'ˈel.ə.fənt',family:'ˈfæm.əl.i',polar:'ˈpoʊ.lɚ',hometown:'ˈhoʊm.taʊn',invitation:'ˌɪn.vəˈteɪ.ʃən',party:'ˈpɑːr.t̬i',activity:'ækˈtɪv.ə.t̬i',letter:'ˈlet̬.ɚ',noodles:'ˈnuː.dəlz',tradition:'trəˈdɪʃ.ən',bakery:'ˈbeɪ.kɚ.i',museum:'mjuˈziː.əm',neighbourhood:'ˈneɪ.bɚ.hʊd',cinema:'ˈsɪn.ə.mə',supermarket:'ˈsuː.pɚˌmɑːr.kət',autumn:'ˈɑː.t̬əm',breakfast:'ˈbrek.fəst',porridge:'ˈpɔːr.ɪdʒ',banana:'bəˈnæn.ə',menu:'ˈmen.juː',honest:'ˈɑː.nɪst',empty:'ˈemp.ti',minute:'ˈmɪn.ɪt',seven:'ˈsev.ən',oclock:'əˈklɑːk',eleven:'ɪˈlev.ən',evening:'ˈiːv.nɪŋ',sunny:'ˈsʌn.i',rainy:'ˈreɪ.ni',cloudy:'ˈklaʊ.di',windy:'ˈwɪn.di',snowy:'ˈsnoʊ.i',weather:'ˈweð.ɚ',report:'rɪˈpɔːrt',degree:'dɪˈgriː',under:'ˈʌn.dɚ',sleepy:'ˈsliː.pi',happy:'ˈhæp.i',hungry:'ˈhʌŋ.gri'
});

