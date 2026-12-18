export interface ShowcaseCredit {
  key: string;
  role: string;
  name: string;
}

export interface ShowcaseAward {
  key: string;
  organization: string;
  title: string;
}

export interface AsciiArtSpec {
  cells: string;
  cols: number;
  rows: number;
  levels: number;
  aspect: number;
}

export interface ShowcaseProject {
  id: string;
  title: string;
  href: string;
  year: number;
  credits: ShowcaseCredit[];
  awards: ShowcaseAward[];
  imageSrc: string;
  alt: string;
  lqip: string;
  ascii: AsciiArtSpec;
}

export interface TestimonialItem {
  key: string;
  name: string;
  role: string;
  quote: string;
  avatarSrc: string;
  ascii: AsciiArtSpec;
}

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    "id": "c21a5fc3480b",
    "title": "Good Fella",
    "href": "https://good-fella.com/",
    "year": 2026,
    "credits": [
      {
        "key": "b2f0c1d9e401",
        "role": "Studio",
        "name": "Good Fella"
      }
    ],
    "awards": [
      {
        "key": "b2f0c1d9e402",
        "organization": "Awwwards",
        "title": "Site of the Day"
      },
      {
        "key": "b2f0c1d9e403",
        "organization": "FWA",
        "title": "of the Day"
      },
      {
        "key": "b2f0c1d9e404",
        "organization": "CSSDA",
        "title": "Website of the Day"
      }
    ],
    "imageSrc": "/media/showcase/be3c66bd045bc48cd8cdbd8a42f4488b340547f7.jpg",
    "alt": "Good Fella website built on The Content Architecture",
    "lqip": "data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAALABQDASIAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAAAAIDBAf/xAAdEAACAgIDAQAAAAAAAAAAAAABAgARAwQSITFR/8QAFQEBAQAAAAAAAAAAAAAAAAAAAQD/xAAZEQEAAgMAAAAAAAAAAAAAAAAAARESQVH/2gAMAwEAAhEDEQA/AOAZNfTWzk2H5+1Xswpxtq7+XGVQVJIkx1ygdnObKtAO1QkoSqDlPX//2Q==",
    "ascii": {
      "cells": "&&!!!!#&&%%$##########################################$%%%\"\"$##%$$$###########$$$################\"#$$$%$$$#$$\"#$$$$$##$$&&KSQV;\"'%%$##########################################$%$%12(*+#$$$#########$$##########$#####\"\"\"\"#$$%!4RLONHMMJLKLBSO(#&%6:9;/$&%%$##########################################$$%%**''($$$$####################\"!#''((*+'&#$$%\"-=;<;9:;9:::5>;'#&&!!!!#&&%$###########################################$%%%##$$$%$$$###############\"\"\"\"#'(,0/+-4443($$$%\"!!!!!!!!!!!!!!$$&%''''&%%%$###########################################$%%%%%%%%$$$$############\"!#$&(&(,,,/122-+(*.($$$%%%%%$$$%%%%%&&%$&%&&&&&%%%$###########################################$%%%%%%%%$$$$###########\"#*./11-+,*(&$&),,*$')'$$$$$$%$##$#$$$%%%$$$%$$$$$$$#############################################$$$$$$$$$$###########\"!&000122/,+*++''$#$)(#\"'(#$$$$$$$$$$$$%%%%%$$$$#######################################################################\"#+/00..0,+,*++)()'$#\"##\"$'#$$$$$$$$$$$$$$$$$%%%%%%%%%%%%%%%&&&&&%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%$$$$#####################\"(../0.,.*$&((('$&######\"&+$\"################&&&&''''''''''''(((('''&&&&&&&&&'''''''''&'&&&&''&&&%%$$###################\",45641/*$$&##$%##########.%\"################&&'''(('''''((()*)((((''''''&'&''''''(''(''''''''''''&&%$#############$###\"(46666430,''##############,%\"################''#'%&''(((((((%'')()'((''&$(''(''((&$(%&('(('((''''''&&%$############$####&',63+)+./.(#############\"(%\"$###############'&=*33+)$((&)**A;5'*'.&%+'-4#)($)+#'.;'31\"*'&*'%*(*(''&&%$############$###\")+$3,#'/($('\"############\"'+%#&##############(&3SII9CL41LM0,`A9N>J8GL@GPO@JGHGBHE:[!SGFHJ<FLIBM?L*%'&%$############$####1314'#/3)!\"'%############!(1'#$##############()!F2F;FKFERA!.M*.K,O8JO+@EDGLDJ9/QH9P\"?CMIGKEQP.F.F=*%&%$############$##\"%346.\"%01-..-($\"##$$$$$###\"&,*$'####$$########((%+/$-'!,*#&(%###&%#.%\"$%!+$')$%(!(,*%\"+$*''-('((('*(&&%$############$###\".5/###+001.($\"####$$$$####\"+,#)####$$########(%>C9I13:).6.&18480+90,664G=G23K-#3&NC.7+,60&&'(('''&'&&%$############$###\"+8/%#&*1.,)%######$#######\"-,!0)\"$##$$#######(#W6!L[I>[ZMQ#Z:Z9XW6N[BBURHL=ZOHKC#Y>\\IQ[JT,'('''''''&&%$############$###\"$1.)$(+.,(&$######\"#######\"10\",1\"$#$$$#######(&/A@;42*==@6&<';(;:=;;-.8<>0*@4?W!'9+>>4;>87('''''&&&%%$$############$###$\"),)'\"&)(&$\"##$##%)######\"\"43#)5%#$#$$$######''$\"$\"$%&!!##&\"&\"'##%$#&&$##%'\"%4'&($&#%%$%%%('''&%%%%$$$###################!.4,'&('%$$%$#\"\"!&%\"$#$#\"\"..*'3(\"&$$$$######&'---/.,,-..---..---....-/..-.-/,..*''((((('''&%%$############################*-*%$$$%$\"\"\"&'*,,//)(%#\"%-.*11!$$$$$$$####&',-*,+,,-+-*+,///-//..//.//0*()))(''&''''&&&&%%%$############################!\"#####*,,02101.+(%$#\"#\"'0.)*3##$$$###$###%&)**+*++**(**'$#$$%$%''''&&'''&&&&&'&'''&&%%%%$$##################################\"!/7430)$\"!!\"#####\"'.0+&0)\"%##########(TRWSWUUTVJY]2.61316/%&&%%%%&%%%%%%%%&%%%%$$$$###################################\"%360-+*($#$$#######\"+2,*&'\"#($########%445455555067('+*+*+($%$$$$$$$$$$$$$$$$##########################################!.1)++*)%###########\"+3/+%(#(1(\"########!!!!!!!!!!!!##\"####$%$$$$$$$$$$$$$$$$############################################(((*+))&#######$###\"+20,')!/3*#######$$$%$$$$$$$$%%$%%%%%%%%$$$########################################################$')('(()*(#####$$#\"\"\"'-23%-('3.#######$#$$$#######$$$$%%%%%%%$$$########################################################&'%%'),**+&####$##\"\"!&+*1&%&$)%#######$$$$$$$$$$$$$$$$$$###############################################################%&'()*)((()'$###$##\"\"\"$'%'$\"##\"########$$$$$$$$$$$$$$$$$$$##$$$#######################################################\"$'(,,.,'%%('&&$######\"\"##$############################$$$$$$$%%%%%%%%$%%%%%%%%%%%%%%$$$$$$############################\"%('*.0-)%$$%%%&$#######\"################################$$$$$$$%%%%%%$%%%%%%%%%%%%%%%$%%%$$####$######################\"%*()+'((%$##$$$%$#################$$########$#$#$$$###$$$$$$$$$%%%%%%%%%%%%%%&%%%%%%%%$%%%$$####$#####################\"#(((+&!#&%$####$&$###########################\"#\"\"\"\"\"\"\"#\"\"\"#$$!\"\"\"\"#%\"\"\"\"\"\"\"\"#%########\"#$$$##\"###$######################'((-,##$%&$\"##$''$##########################$*'*'++*)+'*++%##,-*,/,$.--,--,.,%+,++,++-,(%%('&(&########################''(+,(#\"#&&$###$&%$##########################$,+*.+./),-*''$#&456591#665444462%231230123+$&+*'*'#######################&'',+(&$\"#%&$####%%################################\"##\"##\"\"\"##$!!!\"\"#$!!!!!!!!\"$!!\"\"\"\"\"\"\"#$$###\"#######################$''(*'&%####$$####$$##########################",
      "cols": 120,
      "rows": 37,
      "levels": 64,
      "aspect": 1.7777777777777777
    }
  },
  {
    "id": "b8418b567549",
    "title": "House of Honey",
    "href": "https://www.houseofhoney.com/",
    "year": 2026,
    "credits": [
      {
        "key": "1936e92bdb1e",
        "role": "Design",
        "name": "Eva Landaluce"
      },
      {
        "key": "6b0290802357",
        "role": "Development",
        "name": "Edoardo Lunardi"
      }
    ],
    "awards": [
      {
        "key": "4e0b3c231290",
        "organization": "Awwwards",
        "title": "Site of the Day"
      },
      {
        "key": "d91d4cfd963f",
        "organization": "Awwwards",
        "title": "Developer Award"
      },
      {
        "key": "11aeb626994d",
        "organization": "Awwwards",
        "title": "Honorable Mention"
      },
      {
        "key": "9a5c365ce285",
        "organization": "FWA",
        "title": "of the Day"
      },
      {
        "key": "1799043770b7",
        "organization": "CSSDA",
        "title": "Website of the Day"
      },
      {
        "key": "da42bd5baf01",
        "organization": "CSSDA",
        "title": "Best UI"
      },
      {
        "key": "770406ae36f6",
        "organization": "CSSDA",
        "title": "Best UX"
      },
      {
        "key": "27db77455999",
        "organization": "CSSDA",
        "title": "Best Innovation"
      },
      {
        "key": "e6254510168b",
        "organization": "Muzli",
        "title": "Picks"
      }
    ],
    "imageSrc": "/media/showcase/dd1aa647aa9b19c7eb7b72f3649e4425a2c9dd44.jpg",
    "alt": "House of Honey website built on The Content Architecture",
    "lqip": "data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAALABQDASIAAhEBAxEB/8QAGAAAAgMAAAAAAAAAAAAAAAAAAAYDBAX/xAAiEAACAQQCAgMBAAAAAAAAAAABAgMABAURBiESQSIxMnH/xAAWAQEBAQAAAAAAAAAAAAAAAAAFAgT/xAAcEQEAAgIDAQAAAAAAAAAAAAABAAIDERIUIUH/2gAMAwEAAhEDEQA/ANPL5+HEukdzlcmzNvtGB1r0amv+UwT4+O+hvsig8QpjjYA/00r8ukYXLr8dDv8AI+6pYWVzEFJBXW9ECjyy7SMWxNOO/scrXlMDQKTd5Fj7LP3RSLPNJHKyo3iN70BRUmRmrqD6T//Z",
    "ascii": {
      "cells": "C>?QMLMTNLMOTMMLMSOLNMMPSMMMMNRSSRSSSSSSSSSSSSSTTTTTTTTTTTTTSSRRRRRRRRRRSSSSSSSSSSSSSSSSSSSSSTTSSTTTTTTSSTTTSSSSNLNMMPHKQOOTRRRSRRRRSRRRRSSRRRRRSRRRRRSSSSSSSSSSSSSSSSSSSTTTSSSSSTSSRRRRRSTSTSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSTTTTSSTTTSSSSRRRSRSQRTUUTTTTSTTTTSSTTTTTTTTTTTTTTSTSSSSSTTTTTTTTTTTTSTTTTSSSSSSSRRRSRURMNLSSSSSSSTTSSSSSSSSSSSSSSTTTTTTTTTTTTTTTTSSSSTTTTTTTTTSSTTTTSSSSTTSSSTTTSSSTTSSSSSSSSSSTTSTTTTSSTTTTSSTTSSSSSRSSSSRSUKEORQSSSSSSSTTSSSTSSRSSTSSSSSTTSSSSTTTTSSSSSTSSSSTTTTTTTTUUUTSTUUUUSSUWVTTUVWUSTUUUTSSTUUUTUXVTTVWVTUUVUUUVTSSSSRRRSRTTEFUUTUSRTUTTTSTVWUTTUWVSSTUUUVTTUUUTTUUVUUUUTSUUUUTUUUVTSA-0-;YH-0-5TVK;2.,.4?OWM///0PS2//3TO:1-+.2AT4/10//,BVSSTTSUSVPAKT3.0.KW7-0-EWSD60-.18GTW@.1.;XJ.1-?O/000/..L?+0.4TB-0,4P<!%!1S@!$!,U<$!!!#!!!'FM!\"\"%OR(!!*O(!$$-.'.S*\"$#*-)@WSVROMGRFBPVQ(!#!CQ-!$!AQ-!!!\"!!!!2U9!$#!8E!$!8M!$$%+,*JU6!#!.&\"!/NT=\"''&$%&'#1I!&&*JT?$'#*J&&&(RU*%&+P3&$#-37FT+&''//6UTUKEPDEECTTSR+$&&%$&&'!D6!(#7RO/$'!>=!''$#*&'!:M&''(0.>VTXA&&$&&9UTR=#'&*3.&'#0L%\"&(AJ8%&!.M$$&&CG('\"*R>983&#\"(L.&''127PTUCJPKCKVSSTR+%''03)&'\"D<!&$3HF-%&!C=\"'&3'#''\":N&''(32=STSY=#($1VSSS:!\"!1]D!!!)WG+!!!!!!$1MV;$!!!!!!'CS$!'(\"!\".O)!\"!&(!3WSVVJBPURSSTR(!\"!IZ.!\"!@V8&!!!!!\"(=X8!\"!FH%!\"!8M!!!\"'(!@XSW>!!!/VTTTG8;8BWK8:9?UWTH=879@KUUSULA;88<COVTJ@:78=FTT?<<<<;9DUUTDETTRSSSSS>;<;MT@:<:JUVOC<99=EPVUG;=;KXI;<:FP;<<<;;9JVTVI8;8AVTUUVYYYXUVYYYXUUVXYXXYXVTSSSUVWWWWWUSTVXXXXXWTTWXXXXXXWUPBKVSSSSSSSTVWWWTSVWWWUSSUWWWWWWUSTVXXXUTVXXXVTXXXXXXXVUUUWYYZXUUUUTRSRTTTSSSTUTTTSTSRSUUUTTTTTTTTTTTTTTTTTTTTTTTTTTTONPKRVSTTTTTTTTTSSSTTTTTSTTTTTTTTTTUUUTTTTUUTTTTTUTTTTTTTUUTTSRSSTTTTTMFJHFECHDCGNGCBDHLHKVUUUUUUUUUUTTTTTTTTTTTTTTTTTTTSRSUTSSTTTTUUUTTTTTTTTTTTTTUUUUUUUUUUUTTTTTUUTUUUUUUUUTTTSUPDEHDGHGFFLLFOHKFFJGFHEHEFHPYXXXXXWWWWWWWWVVVVVVVVVVVVVVWWWWVVWVVVVVWWWXXXXXXXXWWWWWWWWXXXXXXXXWWWWWWVWWWWWWXXXXXXWLMLKINGJIJHGMFFPGGGEGFFFEFFEEEEEFIJKLLLNOOOOOONNMLLLLLLLLLLLLLLLLLLLLLLLLLKLKJJHGGGGGGGGFGGGGHKKLMMMMMMMLLKKKKKKKKKKJIHHKJIHHHIGGGGGGGGG9@63323454566789;=?B8*01379;<<;<<<<;;;;<<<<;;;:9998888765426<<9754466777787889@A+&)))+---,++*++*+,+))*12;;98888876544443=F;9GIHHHHJIJKKLNORK:-57;?ACEFFFGGGGGGGHIIIHHGGFFEDCCCA@?<8;BFMLJJJJJKLLLMMMJ@EE,)4*+2.---,,--.5-+02&'38??===<<<;9888765=H=:MTMIFEHIHIHGEFOL;1;91578998888766666665655556656555436:;AGQIC@A@=?A@=:@SN?FD,.5*(8,+.-...-+;@6>5\"!2:AA@@@@??>=;::877?K?=MRMIHJHILLHHHGPO<2=9&&'****++,/.//*+**('*)+*))-*-,)%)2;<CIPLJGIGFFED@@CURBFD.28/09,>EBBCC9/2<5:.*'3<DEDEECCCCB@>=;::AM@@KEEFFFGGHJJKMQVO=3?;(&*,0./0/-1423220421.,.,/.5110+&+6==EKLKIGGGHIJJJMOSOEHI353147<?>=??>=:856322;=AJHGFCFFCA>>?>>=<@MA?MKJJJKLNOOOPQSTO?3@=)&*./.21*+,+266623/1331-.2.0./)&.6><EKOLJIIJJJLLLMNLIFIN4.)35=2.461451+(,*+.3JB;8:9697??9459=>>=@LAAPV=7939966;9:7BS@5B=)(,,.00/+0.1;428342584/./332./,(07>=ELQ>?=><;F?=896LMEGH83!4=9+568;,4&(6?>BCJD;437731-.<91/3;>>=@LCBRU5+6+//,2@3/,;UA5C>*(*)/52-44(:::;95634155231981+,)08?>ENO3671.,51310/JRFHE43*48610555(/\",G:@GFB>>A?;84,*.<<2-1;@?=@MDCSU85628<73??0.:WC6E?*&)--5343165;6=<?821.186/*101//.08@>FPP2-.0./1,.000KVJKH7:<?BDD??><<9=;?@=:@A:36650)+02?@613:A@>ANDETV7363?<66;<209XD6E@*$)*16505863302560+/<6615239/.4108@>GRO1/*,.170/739PJJPM,)38:::;985,.;CD?<92==;<:447:6;DC=;:=AA?BOEFTX705*62,5985/<XE7FA+%(*010260./.*,22-./*+5461-3,0--17@?HRP8340*.1-265:Q8ESN)'95111562)*1,1B<>8.1<AEJB?G>8>DECA?@AA?DOFGUW948,20-15663@YG8GB,\"'(,,1.1-0-+**.,*0302814909642227>>JUQ6932332061,6Q;ASM**2-))-1,(&\"3H>?7@A..(5:LG<G?<ACDDC@@AA?FPHGVX7363=521,/54?XG8HB+'+)(*(&)*()()'('&$()*-1,)-++++(.48<KUP7A3486936326Q8DTL99;>?<:951-:XUK@>HA=.,03=A>H==AACCA@?@@?HPGHXX52/)73,.**:BDZH9FB?CEEFDAB@@@?=<=<;<<<<:989:98770),46<JPM16476692113:T6IUN;<=>=6556BEMTOKGEG?A89-!#;:<9>@A>?>>@@?>KN=;KWG@@;A?=A=DCFOZJ6><CMMOJCDLQRTSRQQRRQQPPQPPPOMKK?01'11;HLM+)5IHJHCDFPNPALSN::86-5.1IXZVHTUTHB;8FFF0DG-!%6?>96:=@BA@J<51.=CQRVWXYZ[]PEOUK*3;5=><7206=DEBFGE>AEGID@CBBCC<0.*+)''6HJK(!7`THHLTPVYMA4>G5**1+14HVMJFFEPMIB>;>?=:BF).:>>>959>@CBAC69::99FIKMLLNOOFGKNO=AFEKNMOOJCEHFDFEC=@EDD?78;=@AA@ABBA>79BCC3.9HBBCA*!\"FL?7>C;56;84VNDGEC@>:'4FLD;:<9BE5@>4@A@<;@AABBBFFFFFGFCFIIKKIB<8>BIIMMOSTOHHFD?<:DA=;<;;0*),.44443333220-:<8:8699<<>>4.5DFGHGCCEEGFCA88PLA?BE?;A@BIGA3FF;G8*CHA6:9=ADCFJKIJJKNLLKGB@<63/-03557847633410./;.,+*5J3)+))430//*,./00*6?=<:88=>A818>=>@ABHOMMOEFG@>9A<547>11??8=C94FF6;=GKD502/06;>HLLNOOLG?9522333),136421/,6103321/2/-.*).L7)-('05=>=<</00//9>=<;;44;=7*,**-*'(*49=8'3:A=:43654.'04353114CE;DE>C0.3257235HLOA57421.//1333-#..)$$$'*,'(+.///2@@>=;;@<::988<@?==<66553;==:983.81*&3.,/*&&'&&('(18H@996794-)/7565323FJD@=::22/+42594",
      "cols": 120,
      "rows": 37,
      "levels": 64,
      "aspect": 1.7777777777777777
    }
  },
  {
    "id": "c5a433ccfc48",
    "title": "Bracket",
    "href": "https://www.bracket.io/",
    "year": 2026,
    "credits": [
      {
        "key": "13ac571f2778",
        "role": "Design",
        "name": "Bracket"
      },
      {
        "key": "f5cb33671c91",
        "role": "Development",
        "name": "Edoardo Lunardi"
      }
    ],
    "awards": [],
    "imageSrc": "/media/showcase/f58f18de006a37fdd5429ac2ce99d59a09615f20.jpg",
    "alt": "Bracket homepage displaying \u201cTreasury built for the real world\u201d and a \u201cBook a demo\u201d button",
    "lqip": "data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAALABQDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAYDBAUI/8QAIBAAAgIBBAMBAAAAAAAAAAAAAQIAAxEEBRIiExUhQf/EABcBAAMBAAAAAAAAAAAAAAAAAAEDBAX/xAAaEQEAAgMBAAAAAAAAAAAAAAABAAMCBBQR/9oADAMBAAIRAxEAPwDoK4aS6wGlKq1Hw9AcyYrojwXx0lcduoyYo7Ja/sbBzJGD8Jlut2W4FSc4M0rNQrUkJsr5GqqrbUQKumqAH5xhMKix3TLMScwi+YYOnKf/2Q==",
    "ascii": {
      "cells": "!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!\"\"!&*'+)(*)&)(')***('*')*)+)\"\"\"!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!&#PPPPPPPPPPPPOOOOPPPPPPPPOOOOPPPPPPPPPPPPPPPPPPPQQQRRQQQQRQQRQQRQQQQRRRRQPPPPPPPPPPPPPPPOOOOPOOPRQQQQQRRQOOOOPPPPPPPPPPPP````````````````__]^_^^_``````````````````````````````````````````````````````````````````````[KMLLMMLKV````````````````_______________`[WROPPNV`_______________________`^ZZ[__[ZZZ[`^[[Z\\`][Z]`___________________[Z`U8=;;=;;8K`_______________````````````````````````````````````````````````````````````````````````````````````````````````__`__```````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````ZZ[[[XYX\\XXXWY]ZZY_`````````````````````````````````````````````````````````````````````````````````````````````````````ZZ[``````_``__```_````````_````^````````````````````````````````````````````````````````````````````````````````````````T?OLPKUQLVKSVZRMQZU\\CRRZWLIGM`GDRQTQ```````````````^]\\\\\\]\\\\^]\\\\\\[\\\\[\\]]\\\\\\\\][[\\`````````````````````````````````````````^GOIA<B@9?=ADH=QO9W[?J?JDCECK`JHGI?U```````````````XSTQTTPSSSQQRTRTPSRTSSRQTYZ[`````````````````````````````````````````]YW\\`Y^Y[[Y\\\\X^[VP``[Z^Z\\YZ]U]^_YZ^_````````````__`ZUXVVVXXVUTTRTSVSTSSSSSSRZ``___________________```_________________^`ID@IJFC^SHGEOIFB\\TMFQFNLKHFOBO`_````_______________XSSSRSSSR[_]]^^^^^_^^^^^^^______________________``_]]]^]]]]]]]]]]]^]`SGLVBBB\\NPDCHD@CX[@JCJKFJVCIFS`^^^______^^^^^^^^^^`B0412201-O`^_^^^^^^^_^^^^^^^^^^^^^^^^^^^^^^^^^^_``^[\\\\\\[\\[\\\\[\\\\\\\\\\\\\\\\][]\\_]]^^^^\\_\\^^]___^`[_`__\\\\_^^^^^^^^^^^^]]]^^]]]^XTTTTTTTS[^]]]]]]]]]]]]]]]]]]]]]]]]^^^^^^^^^^^^^``]ZZZZZZZZZZZZZZZZZZZ[[[[[\\[\\[[\\\\\\\\\\\\\\\\\\]\\^]]]]^^]]^]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\^^^______]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]]]]^]]]]]]^``\\XXXXXYXXYYYYYYYYYYYYYZZZZZZZZ[[[[[[[\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[\\\\[[[[[[[[[[[[[[[[[[[[[[[[[\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\^``[VWWWWWWWWXXXXXXXXXXXXXXXXYYYYYYYYZZZZ[[[[[[[[[[[[[[[[\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[Z[[[[ZZ[[[[[[Z[[[[[[[[[[[\\\\\\\\\\\\\\\\[^``ZTUUUVVVVVVWVWWWWWWWWWWWWWWWXXXXXXXXXXXYYYYZYZZZZZZZZ[[[[ZZZ[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ[[[[[[\\[[\\[^``ZSTTTUUUUVVVVVVVVWWWWWWWWWWXXXXXXXXXXXXXYXYYYYYYYYYYYYYZYYZZZZZZZZZZZZZZZZZZYZZZZZZZZZZZZZZZZZZZZYYYYYYYZYYZZZ[[[ZZ[Z]``YRSSSTUUTTTTUUUTTTUUUUUUUVVVVVWWWWWWWWXXXXXXXXXYYYYYYYYYYYYZZYZYZZZZZZZZYZYYYYYYYYYYYYYYYYYYYYYYYYXXYXXXYXXYYYYYZYYZY\\``XQRRRSSSRRRQOPQRSSTTTTTTUUUUTUUVVVVVWWWWWWWWWWWWWXXXXXXXXXXXXXXXYXXXXXXYXXXXXXXYYYYYYYYYYYYYYYXXXWWWWWWWWWWWXXXXXXXXX[``XOQQQRRRQPPMGGGFFGFHHIJKKMNPPQRSTUUUUVVVVVVVVWWWWWWWWWWXXXWXXXXXXXXXXXYXXXXXXXXXXXXXXXXXXXWWWXWWVVVVUUUUUUVVVVVWWVVWV[``XOPPPQRQONLQXUUVRRPKMNJJKHHGJQQRTTSTTTTUUUUUUVVVVVVWWWWWWWWXWWVVWWWVWWWWWVVVVVVVVWWVVVVVVVVVVWVVUTTSTSTTSRRTTUUUVUUUTZ``WMOOOQQPMLJS]\\\\[WVWVVUWY\\YZZWVWXYUOQQQRRRRRRSTTTUUVVVVVVRUUSUTRRUVVYYYYVUUTUTUUTUUUUUTTTTTTTTUUTSQSXZ[SUZUSRRSTUUTTTSY``WMOOOPPOLKIUWXYXQR]YYXZ][\\[\\TSUWZRLNLNOOOOPPQQQRRSTUVVUUVVTSSRTZYVXXVW[VRTTRQRQPOPQQPPPPQQQRSTUTSPT[ZZRV\\\\\\OPRSTUTTTRY``WLNNNPPMKHJWYXX[LTZSUTRSW[\\[TVWXYMFIKKKLLMMNNOPPQRSRPPRQPSVVUUTSRRSRQPPRQJEOSQSOOOMPNRUVQTROPPPOLIQPMMOPU_\\MPRRTUSSTRY``VKMMMOOLJFM[\\\\[[OZ\\[\\YVVYZ\\UJMMMXUTQNMLLLKKKKKLNOOONOMNLMPTTTSUTQRRRRSROQ;&N^XTQQQPWVV\\_\\WKLIKLLMIV`^^_^]_ZLPRRTUSRSQX``VJLLLNNKJGHJIJMNPQTUWUXYZZ\\OCFDD\\`Z[_Z[^\\\\[ZVUSKKKNONPQRRRRPPPPPQQRRRRSOP@'G_\\TLKJLMUQUZ^^IIPVXWTT[_^___]^YLOQRTUSRSQY``UIKKKMMKIHFCBAAABBBBCBEFGIKHFGDK^PHO^[^_Y^^Z``THKOQQQQQRSPRSRRRQQQPPQQRNNC(B_ZTMLIKHOMMLT^JGMNSWSN[_^___]^WLPQRTTRRRPX``UHKKJLLKIHGGFFFFFFFEEEECCCCEFEAQ_QLMZTTWZX\\^Y`MGLOOQQRQPQMHILKIOQQQQRRTPOF*>_YRLKJNJQRRVZ_MFIOQPOL[^^^^]]^ULPQQSTRQRPX``TGIJIKKKJIHHGGHHHHHHHHHGGGFFFEBX_``]XIIGP``]Y_HHKNPRQQQOMNNMMMMQRSSSSTTQQI,8^Z[Z\\[Z\\[[[\\\\_OEHLIKLJY^]]^]^_UMQRRTTRRRPX``TEHHHJKJJIIIHHHHIIIIHHHHHHGFFCG]_`]]TSWWZ``Y]YDHKNOQQQPRRQRRRRSRQRRRRRQQOK*0]]]^]]]]]]]]\\^UFILHGGFFJLOOOQRONPQRSSQQQOW``SEGGGHIIIIIIIIIIJIIIIHHHHHHFFBM_^`[_PTX````Y`RCGIKMOOPOPPPPPPOPPQPPPPOQRNJ-,\\^^^^^________`LGMKGHFEFKLIIKLMNOPPQQPPPNW``RCFGGHHHHHHIHHHIIIIIIIIIIIHGFCV```\\]X]_____Z`JEIKLMMMONPOOPPOOOPPPQPNOQPLM3,U[XXWVVTSSRQPOOHGKKJOLKIMOLNOPPPPPQRRQPPOW``QCFEECDFHGFCEGGGDDFDDGHHHHHFEDIMNPRRSTVWXYZ_\\CFHHJKLMMMNNNNNLNNOPPPNPPOOMLB?CCBCCBCCCDDDDDDHHHIIKKHLLLIHJJKKMOMOLKLPOW``SCEEEEFGGGFFFFFFFFFFFFGGGFFDDCA?=:=><=?EEFHKK@CCDGFILKLLMLMNNMNOONMOONPPMLLMLKMMMNNOOOONNNNMMMLMMLLKKLMNNOOOPPPPPOOONX``_[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZYYYYXXXXWWXZ[\\\\\\\\]\\][\\]\\\\\\\\\\]]]\\]]\\]]\\\\]\\[[\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]]]^]^^]]]]]]]]]]]]]]]\\]``",
      "cols": 120,
      "rows": 37,
      "levels": 64,
      "aspect": 1.7777777777777777
    }
  },
  {
    "id": "f80cf1951dde",
    "title": "Aspen Search",
    "href": "https://www.aspensearch.com/",
    "year": 2026,
    "credits": [
      {
        "key": "a14d46d478aa",
        "role": "Agency",
        "name": "Code Resolution"
      },
      {
        "key": "2d298c3cb622",
        "role": "Design",
        "name": "Louis Saville"
      },
      {
        "key": "6de015a55cad",
        "role": "Development",
        "name": "Edoardo Lunardi"
      }
    ],
    "awards": [
      {
        "key": "173247f6aa5d",
        "organization": "Awwwards",
        "title": "Site of the Day"
      },
      {
        "key": "3f03f3329555",
        "organization": "Awwwards",
        "title": "Developer Award"
      },
      {
        "key": "22cd56585806",
        "organization": "Awwwards",
        "title": "Honorable Mention"
      },
      {
        "key": "e555df9eaed2",
        "organization": "FWA",
        "title": "of the Day"
      },
      {
        "key": "6ef193836af4",
        "organization": "CSSDA",
        "title": "Website of the Day"
      },
      {
        "key": "b0a03320f5b5",
        "organization": "CSSDA",
        "title": "Best UI"
      },
      {
        "key": "a43b1c0791b4",
        "organization": "CSSDA",
        "title": "Best UX"
      },
      {
        "key": "453edd31e59a",
        "organization": "CSSDA",
        "title": "Best Innovation"
      }
    ],
    "imageSrc": "/media/showcase/d79913ca416f63f31c617b2c3936befb77a3d6ac.jpg",
    "alt": "Aspen website hero section describing recruiting for software and AI/ML roles",
    "lqip": "data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAALABQDASIAAhEBAxEB/8QAGAAAAgMAAAAAAAAAAAAAAAAAAAgEBQf/xAAjEAABBAEDBAMAAAAAAAAAAAABAAIDBAUGESEHFDFBEhPB/8QAFwEAAwEAAAAAAAAAAAAAAAAAAQIDBf/EABsRAAIBBQAAAAAAAAAAAAAAAAABAgMRExVR/9oADAMBAAIRAxEAPwBhKWfO0ZlrsjrngOafxZtq3WONbq3tqt9wuukawRDfkq+yM0guQxBxEbfDfSXnMknrbAd+e7YgxZu0WxomihYijlvV432XNHzJj53QodiR32efSFHIzE2VXiP/2Q==",
    "ascii": {
      "cells": "&1,3````_[[ZZZ]````````````````````````````````````````````\\_[Y[_ZZ[_ZZ[[Z_\\Z]``````````````````````````\\V^*%()'#$$#\"'!8,326_^^_]XYWXW[_^^^^__________________________________^^^^_Z^YVX]WVX^WWXWV]ZV[_^____``______^__^^^^^^^^_XS\\*&*+)#$$#\"'!8USSW^^^^^_^___^]^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]_S@BBBACCCBCCCCBBCDDCDCDEFJQRQNLKKOUWXXYYYXXXXYZXRPPPQRRRRRQQR```````````````````````````````````````````````````````````T;<;;<===>=>===>>>?@@@@@?>DKLIHCAFNSW[ZZZZZZYYYZ[\\[[\\\\\\\\\\\\\\]R`_`````````````````````````````````````````````````````````T<=<<=>>??@@@@@@@AABBBA@?>>?DGDA@@FOSVYYZZZZZZYZYYYYYZYZZZY]@```````````````````````````````````````````````````````````T9;;<=>>>??@@@@@AAAAABA@?>>=>B?>ACDIQSVVWXYYYZZYZYZZZZZYYZWZ@```````````````````````````````````````````````````````````XKE=;=?@@@AABBBCCCCCBBBA@>>>=<=>?DFHNPOPRVVVY[ZZYYXXWXXVUWV\\@```````````````````````````````````````````````````````````UFRTI?>?AAABBCCCDDDDDDDCB@@????@>?FKLMOPPOOSUWXXWVRQRTVWXZZ^@```````````````````````````````````````````````````````````U>?LWTLB?@AABBBCCDDDDDDDCBBAA@?@A??CIMMLLIIJIKMPPONPTVYZZ[Z^A```````````````````````````````````````````````````````````WEB;FVXTKA?AABBCCCDDDDDDDDCBBA?@AA@?@DHLMLKLKNNOOQTXZ[ZZZZY^A```````````````````````````````````````````````````````````WEB=;DUVWTG>@ABBBCCDDDDDDDDDBAA?>>>@A@BFKMNOOPNPSTUXY[[ZZZY^A```````````````````````````````````````````````````````````VCA>>;BUVVWNA>BBBBCCCDDDDDDDCBB@?>=<>AA@BDJLMNORVXXXY[ZZZZY^A````YP\\``````````````_`_```````````````````````````````````WB@>;<:BVVVXTE>BBBBCCDDDDDDDDCBBA@?>=>>?@AFKPPQSVYZ[[[[ZZZY^B```^/!7`_``YV\\``^`[X^```^XX^``^`ZX_````````````````````````VA?;:;=9DWVUVVI@BBBBCCCDDDDDDCCCBA@?>=<==@FJNRUWYZZZZZZZZZY^A`_`<0Y#H`T2@G8F\\.7@>1G`I8DC6M[,9B;.R```````````````````````U><;;@><;JVTTTVL@ABBBBCDDDDDDDDCCBBA@?=>ACFIJQXXY[YZZZZZZZY^B``P!K`<![U.=DCM[\"G``M!D\";GG8(P$G``-6`_`````````````````````U??>@IEDIAOTSTSVNABBBCDDEEEEDDDCCBAA@?=>CGGLPORVXYZZZZ[[ZZY^A`\\'0>;>'0UDMN9&S'A_`G\"H$:NMB@T!N``/4`_`````````````````````U?AFJPPPRKGUTTUUWPCDEEFGGGGFEDDCBA@??>=;;@IOPRVVYZ[[[[[[ZZZ^@`F2^`_`T-F;9@:BY%6=83L`N8;<8M\\0R``:?`_`````````````````````XLNRTTTUWXNOUTUVVXOEFGGHIHGFEDCBA@?>>=<;:>GORVXXYZ[[[[[[ZZZ^@```````````^\\^`\\+Q`\\`````^]````````````````````````````````[Y[[ZXZ\\]^^XZZ[\\\\\\^SKLLMMMLIHGC?><;::98768=IQSVZ[ZY[[[[[ZZY^@UUSTTRRSSTTWXVUVQTXXVVWTTTWWVTSRRRSSTUVVSTVXXYYYYYVSRSRPVY[O:=;;::=>>>?==>>?>??8778766553;MLLKLKJJJJIKPUVY[\\\\[\\\\\\\\\\\\[Z^@KEDFFDDDDGLNPONOMNQPPQRPJFKMJFBABADHIKKHCFJMOTTTTTJHFEA?NTXD!*)'()%(*))('*-++*)$+*+--,+'!2]IMRKOQQNMQPJLKKNDMMKLNOLLKKY?LIECCEEEGNRQRQRTROPRRTUUPKKJHFEFGHKLLKJFEFGJTVUUVTLKJEFHTTXE!/2344241,431699.444564054)%!4ZFEIHFGDEFCLNBDEEFFHFJHIEITS[@LHEA????CIKKMNNPPPQQSUTSNMMKIHIKJMNMMHGHFDCIUUUUVSJHFDFKMKM>!111420/2544124753.22(!#\"$!!!3[LKKFILKKIGKMJFGHRYXXXWXWXYX\\?LJECCCB?BFHJIMNLHLMNRSRQQSSSQPPPRRRPPKGHDAAMWUUUVNIFCABCEDI=!///0326-201/336+!\"\"\"!!\"\"\"\"#!3\\RUURTUUVUTTUYYXYYYYYYYYYYXW\\@JJFFEDGFGHHJJJLJILKLNRTTTRRQRSTUUVUQMJGDBBCRWVVVWPGDADB@BEM?!!!!!!!\"!!!!!!!!!!!!\"\"######!3[KKLLNMKKOLLMXZZZZZZYYYYYYYX]@FDDFGHIIJLLHHHIMSRRPNRVWUSRSTTUWXYVPJDCBCCEVVVVVXRDB??BDFGJ<!!!!!!!!!!!!!!!!!!\"\"######\"#!3\\\\\\[\\\\\\\\\\\\\\\\\\ZZZZZZZZZZZZZZY]AKHCIMNMNMOQOLMPTXXURNMPQRSSTUVWXXWRKCAABACHVVWVTPMG>>@FIKHI<!!!!!!!!!!!!!\"\"\"####$$$$$$##!3\\YYYYZZZZZZZZZZZZZZZZYZZZZZY]AGIDFHEJMORSSSTVYXXUURMMQSRUWXYYWTOICABBABKMVWTQPPNIDC?BGHKTC!!!!\"\"\"\"\"#######$$$$$$####\"#!3\\YYZZZZZZZZZZYYYYZZZZZ[[ZZZY^BHMKFEFJLOSTXYYYXWVUUSNLMPPRRVVTQLGDCB@?BGLKTQPQRRRRQOE>@CENB!\"!\"$$$$$$$$$$$$$####\"\"\"\"#\"#!3\\YYYYZZYYYZZZZZZZZ[[[[[[[ZZZ^BKMNKKGJLOTWXXXXXXUTRNLHINNMMNNLJFDBA?>BFIKLOQRQTTRRPPOB?A@C;!!!!#\"\"\"\"\"\"\"\"\"\"\"\"\"\"\"\"\"\"\"\"#\"#!4\\YZZZZZZZZZZZZZZZ[[[[[[[[ZZZ^BNRNMMJHJMPQUVXZZYUTQMLIHGGGIKIIGDCCB@CFGKPQQQPSTUUSOOMFDEDC8!!!\"#######\"\"\"\"\"\"\"\"\"\"\"\"\"\"#\"#!4\\ZZZZZZZZZZZZZZZZZZZZZZZZZZY]BRWRPOPKJMOQSUVWXXUSQNLKGECB@>?><==ABBEFKPRRRQQQPPPQOLGGFECE9!!!\"#$$$$$$#####\"\"\"\"\"\"\"####$!4\\YYYYYZYYYYYYYYYYYYZYYYYYYYX]AUTSSSROJKOPPSTTUTRQPRMJGCA?<<<;==>AEEFJMMNTTQPOOPNKIIHGBAAE9!\"\"\"#$$$$$$$$$##\"\"\"\"\"\"#####$!4\\YYYYYYYYYYYYYYYYYYYYYYYYYYX\\ARVTTSRNKJHLNNRSROPQQPMKGDA@??@DFEDGHFFKKMPRRSRNMKIGGGGEBAAD:!\"##$$$$$$$$$$$#\"\"\"\"\"\"#$$##$!4\\YYYYYYYYYYYYYXXYYYYYXYYYXXX\\@QUSTTURMIJJJHINNKHGHEAA@@@AADGIJIINLGFKKJLNMOPOLIGGHFBAA@@E;!\"!!#\"\"\"\"\"\"$$$$#\"\"\"\"\"\"#$$#\"#!4^YYYYZYZYYYZZZZZYYYZZZYZZZZZ^APRTVVVUMFFGFDCCDD?=<;;<=<>BEFHIJJLLIEDFEBDLMKKKIGFFEB@?@@AG=!$**'(,++**$$$$#\"\"\"\"\"\"#$$##'!.GRZX[E1N[YTJNLLQ[N<IFIZM?KILO8MLNQPOOHDDEDBBA?=;<;;<<<=@DEFGFFFIGDBCCCBBGIIGFFDBCB@DFFDEG=!#$$$%&&&%&$$$$#\"\"\"\"\"\"#$$##$!2XXYYYTMWZYXWXWVWZWQUTTXWSWUUZ?",
      "cols": 120,
      "rows": 37,
      "levels": 64,
      "aspect": 1.7777777777777777
    }
  },
  {
    "id": "2e314a02543e",
    "title": "Anuc Home",
    "href": "https://www.anuchome.com/",
    "year": 2025,
    "credits": [
      {
        "key": "964b8d2cab7e",
        "role": "Design",
        "name": "Eva Landaluce"
      },
      {
        "key": "beaf5ea1c557",
        "role": "Development",
        "name": "Edoardo Lunardi"
      }
    ],
    "awards": [
      {
        "key": "790d898292bb",
        "organization": "Awwwards",
        "title": "Site of the Day"
      },
      {
        "key": "7c953231a773",
        "organization": "Awwwards",
        "title": "Developer Award"
      },
      {
        "key": "d8f086a89038",
        "organization": "Awwwards",
        "title": "Honorable Mention"
      },
      {
        "key": "45aa7ef107ea",
        "organization": "FWA",
        "title": "of the Day"
      }
    ],
    "imageSrc": "/media/showcase/ec80e52f1fe72f2d882ec6a1d067090a79cc4288.jpg",
    "alt": "Anuc Home website built on The Content Architecture",
    "lqip": "data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAALABQDASIAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAAAAYHAgX/xAAkEAACAQQBAwUBAAAAAAAAAAABAgMABAURBhITITJBQmFx0f/EABYBAQEBAAAAAAAAAAAAAAAAAAIBA//EABgRAQEBAQEAAAAAAAAAAAAAAAEAEwIS/9oADAMBAAIRAxEAPwBEtsbyObJ3IbOqGeTuTHu+fs1vH8VuEy8TR511VASzrvYb21TBf2lvBnYI4olVJPWB8v2undwRQzQrEgQFgPFB7S08lPH41l0lkD5FXYsT1GQ7NFVa3xNiY+o26kk7JJP9oqaMsy//2Q==",
    "ascii": {
      "cells": "_VUVWTSZX^`````_```````_``````]YZ[^```_``````______________^\\WYY^_______________________^^ZWXX_`_```````_____________`^_`_^_^_``\\RG=720015:ALW```_``_`>-49@KW_``_```_6.0////////00.66.//////////////////////////,=`____```XLB:510////////////0,G`````_O:,$!!!#$$$#!!\"(2DX`````6!$!!\"'1CX``_`_,!$##\"\"\"\"\"##$!,,!##\"\"\"\"\"!!!!!!!!!!!!!!!\"\"\"$!5`````XC2(\"!!\"###\"\"!!!!!!\"\"#$!A````M0\"!$''''''''''''&#!(=Z`_`8\"('''&#!'=Z``_.%''&&&&&&&&'$..$'&&&&&&%%%%%%%%%%%%%%%&&&'\"7`_`Z=(!#&''''&&&&%%%%%%%&&&'!B``^;!\"''&&&&&&&&&&&&''''&!*N``8!'&&&&''&!*M`^.%'&&%%%%%%&&$..#&&%%%%%%%%%%%%%%%%%%%%%&&'!7``M*!&''''&&&&%%%%%%%%%%%%%&!B`^5!''&'&''&&&&'&&&''&&&&'%$J`8\"('''&&&''%#I`.%''&&%%%%%&'$//#&&&&%%%%%%%%%%%%%%%%%%%&&'\"8`I$&('&&&'&&&&&%%%%%%%%%%%%'!B`=!('''''&&&&&&&&&&&&&&&&&'&%V;!''''&&&&&'&%Q0$'&&%%%%%%&&$//#&&&&%%%%%%%%%%%%%%%%%%%&&'!;V%'(''&'&&&&&&%%%%%%%%%%%%%&!BU&''''&&&%%%%%%%%%%%%%%&&&&(!:;!'&&&%&&&&''#50$''&%%%%%%&&$//$&&&%%%%%%%%%%%%%%%%%%%%&&'!;9!('''&&%%%%%%%%%%%%%%%%%%%&!AF!'&&&%%%%%%%%%%%%%%%%%%%&&'$-5#'&&%%%%%&''&)*&''&%%%%%%&'$//$'&&%%%%%%%%%%%%%%%%%%%&&&'$5-%''&&%%%%%%%%%%%%%%%%%%%%%&!AA!'&&&%%%%%%%%%%%%%%%%%%%&&'%+3$'&&%%%%%&'''((''''&%%%%%&'$/0$''&&%%%%%%%%%%%%%%%%%%&&&'$4,%''&&%%%%%%%%%%%%%%%%%%%%%&!AA!'&&&%%%%%%%%%%%%%%%%%%%&&'%+3$'&%%%%%%&''&+1&(''&%%%%%&'#17#''&&&%%%%%%%%%%%%%%%%%&&&(!B3$''&&%%%%%%%%%%%%%%%%%%%%%&!AA!'&%&%%%%%%%%%%%%%%%%%%%%&&$+3#'&%%%%%%&&'&+F%('''&&&%&&'#1N#'''&&&&%%%%%%%%%%%%%&&&''&'[F!(''&&&&%%%%%%%%%%%%%%%%%%&!AA!'&&&%%%%%%%%%%%%%%%%%%%%&&$+3#'&%%%%%%&&'&'Y>!(''&'&&''(%/`>!('&&&&&&&&&&&&&&&&&&''''!G`^4!('&&&&&&&&&&&%%%%%%%%%%%&!BA!&%%%%%%%%%%$$$$$%$$$$$$%%%#+3\"&%%%$$$$%%&%'W`;!%''&&&'''%/_`=!%''&&&&&&&&&&&&&&&&''##E`_`\\4!&''&&&&&&&&&%%%%%%%%%%%&!BA!&%$$$$$$$$$$$$$$$$$$$$$$$%\"*3!%$$$$$$$$%%%'W``I*!$'''&&'$.^``J+!$''&&&&&&%%%&&&&&\"!/P`_```_B'!$'''&&&%%%%%%$$$$$$$$%!BA!&%$$$$$$$$$$$$$$$$$$$$$$$%\"*2!%$$#####$$%$&W`_`[B,!!!#$&$.^`_`[C-\"!!#%&&&&&%$\"!!#1H^`___`__`W>+!!!$%%&%%%%%%%$$$$$$%!B@!#\"#\"!!!!!#\"!!!!\"!\"!!!!!##\"!(1!\"!!!!!!!!!\"!$X`````_RA4,(%!,_`````_RB4,(%$###%).7EV`````````````^P@3,(%$$#$##\"\"\"!!!!\"#!BP?><8:<=>?=5576<>9<:==;=:58=>?E76<:958:78868;JNNOOOQTURMHA=CSQRRRRSVVSOJC@??ACFJNPQPONMKKSPNNMMMOQROKD?=<=<;<<=>>>A>995LVLGB:=AEHJG8?;@LF;C?FE@GE=AJIILCKI9:=@FA>@;?@;=?=;==?@ABBCDJHCEEFGGFEEFFGHGFFC;777=@@=964E@========>??AABEBBDDEGHIB9:=5LUJEA9;?CFHF8>9@LF<C@FEAIIIIFEDI>KL@BBHNGHHFJIKKMCDD=??@@>>=EGBEFGGGGGEDCCFFCCB:9::?BC?<63GB???@A@AAAAAB@ADBADDFHIH;2,11IUKEA9;?CFHE8?:ANG>EAGGBIECGHDAB38C723:E<>=:?B?AB6:4-6A9<?@BIJD53233/4FGHDCHDGC:899?AA>=;;GB>>??@@@@BBBCACGEDFGHKKLLE=;6LUKDA9:>BFIF:A;BOI?DBFEBFFFEDBEH@KMMJMLMHKF<JKJLNFFB9AKEEIBFMMG.&&%$&5DAHDCGCGC8678>AA>=>=HC??@@@>=<===??ADBBEGKLMMLKG7CUUKD@9:=CFIG;A<DLGAFDGCA@>=73:?G>BAFBCDE@AD?DGCFH>>=DCBD<6?CLKE)(/11.6<DKBAHCGC7679?BB?>A?HD@@@@B@>=>>==?@A@@>8ELLOOMC0=WSGB?9;?CGKI;E>HF9=<:;97550(,<?F@KKJJIKLHLMKNKBFH=<8@ABD@;EDKMF548:9464>K@@GDGD9788@BC?>@?HC@@@ACBBBCCCCDEECA:39BB9GO@/3VPBBB>?ACCAA;7@@9=;3331//.+(*<CIAFEEEEGGDGHFHICDH>>88=>??<6>K<75120/4CG4;D?EDFD:789?CB?=@?HB=>>ABAABEEDEEFFD@5067=77@90/TQ?A@A?5355-545,*1:6541/.,)(&1BG>@AA?@BDB?9:442/6;645AA@@E8;L5).,.+(/47/-<?DCGF<9:9>A?<=74A:788>?@BCDEEFHHHE?3/-...*-++!IM5889<;10121/))'!1631/--,*)('4?5;:=CCDFD=03/+*(.91-+0124C<3E=/<,)2*/3,(&*4?@DF=:::A==;:;;GA==>>>@BDFGGGB?=<;3190;:.6462KL488:;>6'&')*,,)\")3/-*('%%%$!*9085.:DEGG?./.*)'2739229==?<8DC:?75:9;?FA=?89>AC>;;<>?@;9:8C=7=ACDDEF@==@==@=/.;C3MP6CGIDRM5889;<8-.+*(&$'&'+('&')+1568>F=@=3/>@CF=,'),(+59I@16;:8665@@69;>@CKKJNJGB:7AC</03@EEA=96A:6@CEHGGGAHIJLKI=0288/@>3>DGESL36689;4!&*.02/)+369=AEHKKKKIJK?=942;<=?:/),/)).;C<61032120AGBGJKKLHFFE@C9..000**3LKKJIJHOKHHGFEEF>EIHHIHD2+202*3967<63LL255676,+-1327@CFKMOPONLJE@;7:?120.4CCBBA948;<>ACEEB>9850/,:LKFFJFFEBABIKKHB>8782=LKKJIHFNJFGGFF@7055420.,+,,,53<<9?@>9MK12001229@FHKLMNOONMKIEA=96538@23209JIHFGIKLLLLKKJIHGFA>;95=MB>=<@FHHJKIIKKMNMKIB;7>BBEEEMIEFEEB9,*./,(,/37676899::@?>=PH*/39AFIJKKKKLLKKJIFA=:6643428?1331=KHIMLKJIIIIIIIHGGGIIFA:AB;==@DCCDDDEEEFGGGGFGC28:99::EA=?ADB4)()('$+8?3111200341-+,HK8@CFHIIIIJJJIHGDA=96322211206>0222;@=?LLIHGHHIHHHHHHGGFDDDIHBB?=@859:=>@AABCCCC@<26<63/*7,$'+//+')))(((252565555421120JQBEEFHIIHHHHGEB?:7411001211317>14217777:BGIIJIIHHHHGGGFFEECIHABA@A?=>?ABBBBBAA><7750,*)*)6DLKKKJKKKJJKKKLLKLMONMMLLLLMFGQ@CCEFFFEDDED@:3/.-,,,-...--+07&%!!'+12100258?????ABBBCB@@?ED=?=<>>=;;9533///333435432/.+5KYWWWWWWVRRQRSSQPQPWZTTTTUUVMEVKLLLMMLLLLMMKE@>=======>=<:79@35689;>ABB@>==C@=;9>DCA@@@A?GHA@>;;>BAAB:8<;=?CDCDDDCFEDCAHLPPPONNMLNOSTSSRQRQOOPOOOPPROT",
      "cols": 120,
      "rows": 37,
      "levels": 64,
      "aspect": 1.7777777777777777
    }
  },
  {
    "id": "001028931711",
    "title": "Edoardo Lunardi",
    "href": "https://www.edoardolunardi.dev/",
    "year": 2025,
    "credits": [],
    "awards": [
      {
        "key": "a1e0d7c2b301",
        "organization": "Awwwards",
        "title": "Site of the Day"
      },
      {
        "key": "a1e0d7c2b302",
        "organization": "Awwwards",
        "title": "Developer Award"
      },
      {
        "key": "a1e0d7c2b303",
        "organization": "Awwwards",
        "title": "Honorable Mention"
      },
      {
        "key": "a1e0d7c2b304",
        "organization": "FWA",
        "title": "of the Day"
      },
      {
        "key": "a1e0d7c2b305",
        "organization": "CSSDA",
        "title": "Best UI"
      },
      {
        "key": "a1e0d7c2b306",
        "organization": "CSSDA",
        "title": "Best UX"
      },
      {
        "key": "a1e0d7c2b307",
        "organization": "CSSDA",
        "title": "Best Innovation"
      },
      {
        "key": "a1e0d7c2b308",
        "organization": "CSSDA",
        "title": "Special Kudos"
      },
      {
        "key": "a1e0d7c2b309",
        "organization": "WD Awards",
        "title": "Site of the Day"
      }
    ],
    "imageSrc": "/media/showcase/4f7bcbe2f921c92cdd73ab3e44633209d089071a.jpg",
    "alt": "Portfolio website homepage for Edoardo Lunardi with featured article, about, and work gallery",
    "lqip": "data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAALABQDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAUBBAYI/8QAHxAAAgICAgMBAAAAAAAAAAAAAQIDBAAhBRESFDFB/8QAFQEBAQAAAAAAAAAAAAAAAAAAAQL/xAAYEQEAAwEAAAAAAAAAAAAAAAAAAQISEf/aAAwDAQACEQMRAD8A5ugLU5x7AZmJ63ja9A1a3Ws1epW+sQdAZouWoVZLlQPCpGzkirCtxUEY8SNjDSor0gl5qVWAAT5+jDL03GUxZmAgXoOetnDFGn//2Q==",
    "ascii": {
      "cells": "/17787788//......./..--/01122112111100/.2770342.42.2,.120,./111111110//.--.///011100//.,**)***********(.:*0,0+,-2..20/3.,0..*%%&%%$/-,*--($$$$$%%&&%'''%&(,,+*((*/410/0034686531//-,///,(%&&%%%%$$$%%%(*/21111311465555555566778:788740278776310+3,.,)**(!!2./,...**)!!!!!!$('%#)/01,(&&'+./,))/56557752/--,.-,(#!!!!!!!!!!!!!!\"$(,01147668798888889:;;99:::7536:;:9751/*'+-..$$#!!'+.,.-%#$#!!!!!!).-)*0333.((()+++(&&*47641121//,+++*'#\"\"#\"!\"\"!!!!!!!!!!#+0279888878888998999657677768:::86400)!\"\"\"\"!!!!!!\"\"\"\"\"!!!!!!!!#%+--,03432+')+++,*''(*.313100//-++,*'%%*+'!\"#%\"!!!!!!!!!%+/3579999878988889964013899999:877630)!!!!!!!!!!!!!!!!!!!!!!!!%'*,134530+(()*,,/.+*)+,)&(*,0/0++,*+*')04,##\"!!!!!!!!!!!#,158:9887667988888661--378:9879876530)!!!!!!!!!!!!!!!!!!!!!!!!%+,14442/+(12022131,++,,***+,..///.7++/-/66/*&$$%$!!!!!!!!%068;::8656878877640,./14677889::9773(!!!!!!!!!!!!!!!!!!!!!!\"$*./00001-)'47876764233322444334410190+.336865/,+*&!!!!!!!!!)158;;:9878865641,+//11236::;<=<<:85(!!!!!!!!!!!!!!!!!!!!!!#&)13420.++(&0065566567756658548674310/+/587551.('%%%!!!!!!!!%,19;=<;:::9851.++/1111237:<=>>=:853'!!!!!!!!!!!!!!!!!!!!!!\"$&+26652,('*10434242331345321142/0103*(0169:98610/+&!!!!!!!!\")08<>>=<;:;95/++./01115878:==<96621'!!!!!!!!!!!!!!!!!!!!!!#$%%%+.-,,*'+/03668841231//.(''(+./*''$\"&',15;=<751+&\"!!!!!!!\"(.4899=968850+*+-,,1447;99678620/*/(!!!!!!!!!!!\"\"!!!\"#\"!!!\"$\"!\"#$%%&-.++/688::4...130+)'(*+,.-(')(''*++04294*'#!!!!!!!!!\"'+..041/21/**-,+-0156::75101/**&!,(!!!!!!!!!!#&&%$&))'#'+**'%&(+**+120//458963/+'0=9333433454666455451144<3*'\"!\"!!!!!!!!!%),///-*++(*.--13579863-)*+*%#\"!+)!!!!!!\"\"\"#%))'*//+**01/,++),-,-055310135412.*$.<:=<<8:8<=:<>>;@:;=>>>?5/,*$#$!!!!!!!!!#'&&()**)+*+-034576651*&%'*+)&$!+*!!!!!!$%%&),**,/.+,/..,+,,,///002443--..-('$\"#/><;;::<7;:;<:9<<99:;=754.%##$#!!!!!!!!!!\"!!!\"',/.-,./121111/*'%(,01.+(%/+!!!\"#&))++/1.,*,+*,-.+*00///0/0/.0/-))(&$!!!!\"-<>;<8999;;:7<;88;:7;9:;9+!!!!!!!!!!!!!!!!\"!!%(/44212/-.....,..++153/,+(0+!!\"%&+//1111/,**('(((*-21431100.-+*'&&$!!!\"!!!,<<9:44565665775365365954,!!!!!!!!!!!!!\"$%$#%*-/3643333-)*+++031./2441-&.+!$%'(+.1010/,)&$%$$$&*,/141//.+((&$#!\"!!!!\"!!!+664+**********)*)()*+--.+!!!!!!!!!!!!#'++*&&*/.1864464-(&'**.32/.0430+$,+\"'*,.,)+)'')'%#\"##$#!\"&+-/.*('&#\"\"\"\"!!!!!!!!!!+8897438862687762553--*,.+!!!!!\"!!!!!!$&)+*&&+-/358431+((((*,,,.-012/+&!,-$(,.01.-*'$%#\"\"!\"$$##!\"#')(&\"\"\"\"!!!!!!!!!!!!!!,@>@<9::>@8:>4:<>@<:42644,!!!#$#!!!!$(&''('&),-//11.+)'&&(*,+++,/110+'$!,-&).12421..%!!\"#$'&%&'$\"!!#\"\"!!!!!!!!!!!!!!!!!!-OIIPPNKSXNJB=@FGLNFNPQLM.!%%''%#!\")+,*/.,,,-/.,-.,++**()))+-.-----,*%#!,-&-246520.*&$$'()+*)*+'$%$\"\"!!!!!!!!!!!!!!!!\"!!,>B>KJE=>>830;96:8>;AKG@</$#%()(&$%./1-032232110/.+++)((*,/111../.-**'$!,/,256950.(%\"$*,++*./+*)))'$$$#\"!!!!!!!!!!!!#$$\"%&&'%&&$#(*+/,...-+.+)-0//+)(+,,,,,4;60/1246620.+*((&()*+.03541////+*('\"+//157:5.+)&%%'++-/121/.,+*()(&#!!!!\"\"\"!\"#$%''&')'%%'('\"!&(+43212213-+-./01111113205>841/13320,***'&*,..-/124341/0/+*,*#+1114663///-*))*,/013101/-/.-,(%\"!!$&%\"\"%*+*)+,,--,,,,+&#&*-10,/0+-2/*,-.141/202861,3:60/.-,,+)*+*(*/343210./010010,**(\"+23344654111/-,,**+,/100/+./0-*%!!!!\"\"!!\"#$'*-01257751.+,,,/333130231/-./135432564604:620,*'(++++++0443220.,./-./...($$!+13364687623431.-+*-04320,,./-*%!!!!!!!!!!\"\"(/0357::::61111-*),/252.,,..***-12341167651-+,.,-,-.-......+**+*/0...+*+(\"!!+/1367678679:9651.*+/001/++--*&\"!!!!!!!!!!!!#,14449:98755650('-/11.*,...--,,/1231/1220+*,/11311/./,(&&''&)*(')*./,(&%#\"!+-/047789:;<=<;961--/000.,,+)&\"!!!!!!!!!!!\"'((,//1455798874/*)-/12+.111112321353/.00.,-36877664100*(%#%%%$$\"!!$**(%#$$\"!++-035799:;<<;;98500231/../-,'!!!!!!!!!!!%$&+*.,.1457866652,)*-/30-1231012567630/1///.09;;;;;:7630,*&#\"\"\"!!!!!!\"\"!#$$&%#-*-13466788989886521331001/.-'!!!!!!!!!!!#'#%+*,.342210111/+'*.153.//.,-,/367641.,,-1115789:988730,*'\"!!!!!!!!!!!\"()&%('.*+/22567777765544244456641//(#!!!!!!!!!!!#&#%*.13221/10--.,*+.166200.,+.//245640++,/24455666655551,*%!!!!!!!!!!!'-.-)'%-.1034688887666643478877311.,(&$#!!!!!!!!!!\"##',132121221++++..2676310111210/010.011136778887789::7/)#!!\"\"!!!!!\"!(1211/(.051144/,,,,,**,.-*)**.//121/../.-,+))*++++,,,,-//.++++*+**+----.-,---,--.-,-,,+,-,*)+-,,----+,-./...,,-+))**+-../121/.:2/GPM1,,4<;6<JFEDCJHIK=36666>1/11/,3IKJECEJGGHHM>=?HGC?GKKK=&,89@MEC5,F?-&*1*,+2.*6EC=.-*./*0OOPPPRJC@=7FK90241012111KPC1/O_`4'0:CE>@[WC::HKKM>*.,,*>0,--,+/=PQ><?MWMIBS:43FH:5T[PIF48426B<4-,SN0%*88<=9-);WWJ;;81<B8EGHKLIKOOJFV\\?2661//2100R\\H0.9=<1-04553398../**+,78899:;33210/.+00-.*2:20/3-+.++,*57316>:422,/,.4;;523678853331344441560)((++)0766755/,./.-.-./0445-",
      "cols": 120,
      "rows": 37,
      "levels": 64,
      "aspect": 1.7777777777777777
    }
  },
  {
    "id": "97c22a90abc8",
    "title": "Serve Robotics",
    "href": "https://www.serverobotics.com/",
    "year": 2026,
    "credits": [
      {
        "key": "e082ee12dcf3",
        "role": "Agency",
        "name": "wild"
      },
      {
        "key": "021d1a7d5647",
        "role": "Design",
        "name": "Eva Landaluce, Monde Marafane"
      },
      {
        "key": "2e179da1b8c4",
        "role": "Development",
        "name": "Edoardo Lunardi"
      }
    ],
    "awards": [
      {
        "key": "8f1d9c8a635e",
        "organization": "Awwwards",
        "title": "Site of the Day"
      },
      {
        "key": "039cbfe3caa4",
        "organization": "Awwwards",
        "title": "Developer Award"
      },
      {
        "key": "785632bb914b",
        "organization": "Awwwards",
        "title": "Honorable Mention"
      }
    ],
    "imageSrc": "/media/showcase/b7825b5fd0f02439d431345d7c86f0a19ee9f27b.jpg",
    "alt": "Serve Robotics website built on The Content Architecture",
    "lqip": "data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAALABQDASIAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAAAAUGAwT/xAAkEAABBAEDAwUAAAAAAAAAAAABAgMEBQAREjIGE2EUIiNBUf/EABQBAQAAAAAAAAAAAAAAAAAAAAP/xAAZEQADAQEBAAAAAAAAAAAAAAAAARECUSL/2gAMAwEAAhEDEQA/AObqU1glR3pViUt97X417Ck/vkYi65totxOXStzkpS2gOJcS5qF+MW21fFnIZVLaDp0VyJySsa+LFlQXGGghe7kCcRJKKB+nXSkqKf08Ut7yv3k6nDM4D7paUS4vkfvDGmeBXfT/2Q==",
    "ascii": {
      "cells": "`RPQQQONNNOOOOOOOOOOOONOOOOPQRSTTSTIHPNOTSSRSSTTTTTTTRRRSSRQQRRSRRTTTTTTSPPSSPPQPOPLIIHIHGFGFFFGHFFFFFFFFFFGFFFFFFFFKKL_^?<<=>745678888888877667789:<>?A900#7XUYZXXY]^ZZXX^[XWX\\^YWY]^XXX^ZZXY[^^XXX[\\]ZYX]A,'''%\"!!!!!\"%!!!!!!!!!!%\"!!!!!!\"<C4Z^DBABC;9:<=?????>>==<<==>?@ACABG5''(0=<>=CC@?DEEEFFEDDCCDCCDDDDCDDDEDA>CGG@ADA>?=;=93*,++'$$###&*$#########*%#$$$$#$,,-[^ECDEE=;<=>@@@@@??>>>>>>@CEGG/(+)'''%\"\"!!!!'8985189765554555555555676-\"1:;0,*'++'$%-3,.,-+))((').((()*++++,2/--,,+++*(-\\^IGGFD<<=>?@AAABBBBBBBCJJJA8?0$&#\"\"\"\"\"\"###$&5?>84>?=<;;;;;::::::;<<=<767?A7*,/153133346/*+**+/122//1-****-7:5333211//.1\\^A<>CCA9:;9::::;>?@@BGLE9GB/42%''&#\"(.,-.*%%#/@?>A@>>=<<<<<<;<;;<<<=<;<<>B?.,/02252./45-#$(*,2540..0)#$$#%+41,/33331103\\_GCHKMK??;:;6568@DCILMK<966?95$$$&)&$),,-,*%%$1DECA@>=<<<<=====>>??@@?AFDFC113567)!!#/;3$&2568764343*!\"##\"$+)%,<;7<9336]^LIIFGKABDED=8::>CENGJPC;C@:A@'#%$(+&%'''''*++)7DDFGEDCBAAABBDDBCA@@@>@H??=335694##%%(86&%-111/32220(####$'&$#(=?:?:69;]]FD@HLNDDHLPH>;9?EE4166))NLELP<5433442003469<>DIJJKKKKJJJJJJKLLMLLKKJJJMGFIDBBAA4\"$&'%16%\"#\"\"####\"!!!!\"\"\"#\"!\"!%:@>?<;;=]^FGNTTTNB<89;4:EPUT5(+-4<LLNLPQONLJEBAAABAAADIPRRPNMMMLLLMMNOPQSSSTUVVVTVVUUUSMO?!#&$#.9322211100..----,---.---:>@><<;<]\\63<CLXJ5+,13+<XXXU=*(3CFC:=JIKLLLLIFFFIOQQQSSONOPRTTTTTUUVVTSRQQTUUTSQNNMJKKICDEC4#$#&.11222345689:<;==944455;B?>=<9;>]];9;>CG@>=?@@@AGJJJ9&!.;;:67IKKKJIIIIIHHHIJJJJFDDDGOQRSSSSTQKIGHJIFDA>:7412:II12;;6)&%$$$#$##,0024456667/\"!!!$286578767]];7665567889:::;<>?7*(3::7BJKMNMLKLKKKKKJIIIIIIIHHFC@@@??@BCDFLL=/*'%%%'%!!\"+GGI@7999999998654431/..-,,+++*)))(''''''%)\\^DABBCBBA@?>>==>?@?=>><:995/38@INPOLKKKKJJJIJJKJIIJ>85322247<BI2%$\"0899941+#!8PP@689;<=====<<=>>>=<====<<<;:;::::986548]]>=>?ABAABCBDEEFFGHIJKKLLLH31.,-1;HQRNLLKKKKKKGKKLLLJE<86:AHMQ5#%%4D9*),ECF@\"4PPC;<<>@AAAA@@A@AAAABBABB@?@@@@AAAA@?=<:=]]B@@?ABBBBCDEFFHIJKKMMMMNPR<67873.+1@ORNMMNNNL7:=<<:=EKGFJORRM)%*IA9K5!C8\"!D*3RQGA@@ABBBBA@AAA@@???>>?>>====<;<;<;;997:]^KIIIJLLMNNPRRTTUWXYYZYZZ[_K4878:;93*,@RRPQQQPKJKIIFJKOLJLQSUM)\"><!!5C\"I0\"0H%5RRE>???A@??>>>>=>>====>>=========<===;;9=]^KIJIIKMOQSUWXYXXXY[[[[ZYXZW=7:::;<=<3)0KVRRRRSSTTTUTTROMOSVWN(\"=E(/M6\"6KDE/!7TSC=<;<??>?>==<<;;;:9:988889998888899986:]_RSTTUUVUSQPNMIDB?>>>>=<<>@DN=9<====>>:/(CWSTTSSSTTSTTSPMOTVXM'&)DIF3$-%&*$%#7UTD?=<>AAA@???>>>>====<;:9988887776667658]^HCA?=;976655567:>@ABDEFGIJIPM9:<<===>><4'?WRSSTTTSSQRQMKMRTVK''&)&#$&*(&%&&\"7TSB<;;<<<<<<<<<<<<====<<==;;;;:9999877668]];79:>@@ABCDEEFFFDACDCA?>>=>CQH8<<=>???@>8*?UQRRRRQT;0QLJLQRTI&&%'&&&&&&&&%&\"7RPB??>@@?>>==<<=<<;<<;;;;::9:::99:999987:]^IFECCB@><:886433457887;=>@CHOQA9<=?@AAAAA<.=RQPPPPQK>OLJLPRTG%&&&&&%&&&%%%%!6OK>===>??===<;<><<<;::;:98777676666665447]]622211225679<@DEHJKLMNMMLLLLMOL99;<>??????=27LPNNOOPRNLIKOPRE%&&&%&&&&%&%%%\"8OJIFDBBCCCA?>;9899:9888777766555555443336]]:8;>ACEGIJKJIIHHGDC@;::88878>FG?478:<=<::9:;32@JLLLLLLJGIMNPB%&&%&&&%%%%%$$\"5:049@EGGFFCB@=987876665655443343222211204]^FEEEEB??=<976534322445446679;<984---.011222342.19ADEEFDBCJLN?$&%%%%%%%$$###\"\"!!!#%).696798776676653355344411111101//.2\\]84412111100210122233456;84226;CJM,!\"\"##$%&&''(*)'(-146778?FI7\"%$$$$%#######\"#\"\"\"!\"#$'-676765333332111222211014445668:=^]511212232234568;>?BDGJK:*%$$$%)3B.!\"\"\"\"\"\"\"\"!\"\"\"\"###\"\"##%&',-%\"####$&##$$##$\"'&\"##\"!\"#%)57654310011145578:<>AACDDEEEDCD^]52456:==AFHIJJKKKKIHGG1!\"##$$$#!!#\"\"#\"\"\"\"\"####$$%%&'('%\"!!!!#####$##$$$####\"\")$\"#$#\"\"#$(688;=<>@EFGIIJJIGECB@@?>==;:;@^^CBCEEECGGFDCA??==?<;>2!#$$%%%%$%$$#\"\"\"\"\"\"\"\"#$###\"###$%'('%\"######$$$$$$###\"\"!$)$##%\"!\"$#5KIHFCABCBCABBBCAAABCCDDCCCBCB^^IGC:=BA@@?=9885445555&##$$##$%$#$##\"\"!\"\"\"\"\"###\"##$$%$$#%&(&\"#\"\"###########\"\"\"!$&#\"#\"\"\"##*CCCB@=?AACDFFFDDDCA>=:97631/1\\^>:9513002667379888:61%\"$#\"$$#$%##$\"\"\"\"\"\"\"\"##\"!\"$$$$$$$##$%(%##\"\"#####\"\"\"##\"\"\"\"!##\"\"\"\"\"##(EHJJHGFDB=<974211.---.---++-2\\\\0,///.../4211.-*-1111&\"!%&\"&#\"!!!\"#\"!!!!!!\"#\"&%!!\"\"#%!!#\"!#'#!\"\"!!!!!!!\"\"\"\"\"\"\"\"\"\"\"\"\"\"\"#\"*=<98421/.-.-,--.-.../-..03345\\]1-..--.-.>KP=HE50,483%\"6P:($&(=@()#&(49314'\"!:.'.&\"*I/-!$.+#*-'(/'&,16=7\"!\"\"\"\"\"\"\"\"\"\"\"\"\"\".2231-/0//.0/./0......-,-14437]\\0-.,,-,-.'?K\"FN;NAQER3!BL.N!:BDH.N!;CRNMVKL*!B9FC<!*S2H:J?H:KACRLRB@@?=;3&!!\"\"\"\"\"\"\"\"!!#-53232010//00//./.-.-...--+*)(.\\\\1,-,,,-,-*?I&EB(NDOGOA+3C!K9I=/G,J8HCN:=NDF*!D9>DC!+K!<@D?C7H/<ODK62223366-($##\"\"\"\"#%*25342200///000/./-.-../..---.-,0\\\\,'*,-.//02354553769?;8:*#!\"($\"!%%\"'$352028/!!\"!#&!!!\"!\"!!&%!\"!!'-)&(*++-*())$!!!!!!#),-,+,++*)))**((*(*))))*)('((())',\\_MKLMNNOPPQOOOOONNONLMLKLFFECDDECDEBGNLNNKIKGEEEDCEEEDEDDECDEDEFFEGIIIIJJIIIGFFFFFFFFHHJJIJJIHHHIIIIIIJIIIHHHIIIIHIHHGK_",
      "cols": 120,
      "rows": 37,
      "levels": 64,
      "aspect": 1.7777777777777777
    }
  },
  {
    "id": "d8ce2cce5e92",
    "title": "Prism",
    "href": "https://prismscience.org/",
    "year": 2026,
    "credits": [
      {
        "key": "e0cc1ec76bd2",
        "role": "Design",
        "name": "Benjamin Kuehn, Louis Saville"
      },
      {
        "key": "de2722b135e3",
        "role": "Development",
        "name": "Edoardo Lunardi"
      }
    ],
    "awards": [],
    "imageSrc": "/media/showcase/dc1b336904b1f9bf83a5e7acb04d07304be55c53.png",
    "alt": "Prism website homepage with headline \u201cUnlocking Protein Dynamics\u201d",
    "lqip": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAALCAYAAAB/Ca1DAAAACXBIWXMAAAsSAAALEgHS3X78AAACMklEQVQokVWPyW4TQRRF+3/5BMSCDRs2iGkBSAwSAhEUoggSMjgxSTp2PMRj222323a9qh7iOV9wUHUDEYujKr26wysnVgvSeM5qsWSz3nBr2dz+w84s69WaxXzJTTojiWYk8Yw0mZMmCybBnIYb07jUOLFJSeMb5jczlvNFFrxerdis1ywXS9IkxWiDKEGmkt0jHRObhDhKSaIUrVLGg5hwEOEYiYgkItYxSZSQxmkWEpmYIAip15qU3Bolt0690mbYD5GJwfr+Q0XoaYSjQo2MdSbSUys0qLHgdX3KpSrFE5fzk2tKxR5V18drThkPTaa3KMtYY3OmI40T+sJ4IEyGmmmQP0wCRb8b0Kx3aNY6eI2QfkszaGsCTzMe5OapDQms3s4Em+UMOsLQEwJPGPWEUT9/CH3FqJ8T+prxUGelOfkCNjj0c4/1D7uC410L/abgt4RBW7AFg25e4jeFdllnWE1W2r8j6OU6G2R9fltwmiVF+0rRqQjdquDVBVvSqQmVgqawZSh8MVx811RPhW7trvRvSL8l9Bq5z6mcKqpFRe1MUT9XNFzJuDoWjj5rdl8Zvr0wbD837L03lI91VmbNttwWdKpC60polQXn8kBxeagoHSmujhWVgqJ0IBS2NLuvDdvPDB8fGd7cN3x6bCjuSFZ8fZEvUP9z1n7liznuvsL9mWPDSweKs11h/4Nm56Xh6xPD2wcRT+9FvHtov68pHwrunnDxQ7JFygVF2Z5Hit9R3gbxp6f4yQAAAABJRU5ErkJggg==",
    "ascii": {
      "cells": "WWW[YY[ZZYYXXXXXYZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYXXYYYYYYXXXYXY[ZYZ[ZZZ[ZYYY[ZZZXZ[[ZY[[[[[ZY[ZZZZ[[[YXXXWXS6>KBLKMMSXWWXYYYYYYYYYYYYYYYYZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYXXXWWVVVVUVSOPUUORQPORTVTOOOPVSOPRVQORPPRW4)+)&!!!7[WXWXS27FEG@@EMXUVWXXXXXXXXYYXYYYYYYYZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYXWWVUTTSSSSQTQJMUSKQMMKOSVRKLKLUQKMOVOKOLKNV.!&!!!!!2ZUUTTTXVVYYYYYWVWWXYYYXXXXXXXXXXXXXYYYYZZZZZZZYYYYYYXYYXYYXYXXXXXXWVUTSRRQQPPQPOOPONOPOPPQOOOQSSSSQRTTSQSTRSSRQPNMMMMLKORSRPPPPQRRSSSTTUVVWXXXXXXXXXXXXXXXXXXXXYYYZZZZYYYXXXXWWWWWWWWXWWVUTSRQRQPPOOPPPPOOOPPPPPPPPQRRRRRSSSSSTTTTTSSSSSTTSTSRRQPOOOOONOOOOOOPQQRSTUUUVVVVWWWWXXXXYXXXXXYYYYYYXXXXWWWVVWWWWWWVVUSRRRQPPPOOOPPPPPPPPPQQQPPPPPPPPPPPQPPPPPQQPPPPPPPPPQPPPOPOOOOONNNNNNNNOOPPPQRRSSSTTTTUUVVWWXXXXYYYYYYYXXXWXYVXWVVWXTTSRQQSPPSOOOOOOOOOOPOOOPPPPPPPPPPPPPPPPPPPPPPPOOPPPPQQRRQPPOOOONNNNMNMMNNOOOOOOPPPQQPQQQQRRSSTTUVVWXXXXXYYWWWXSMWMSZXSKWTTTSTISTITTTSSTRPPPQQQQRRRQQQPPPPPPPPPPPPPPPPPPOOOOPPPPPPPOOOOOOOONONNNOOOOOOOOOOOOOPPPPPPQPQQQRRSSTTUUUUVUTTZ=%`,+;95'@8>?7@!4@.655@65BTQRSSSSSSSSRQQQQPQPPPPPPOOOOOOOOOOOOOOOOOOOOPOOOOOOOOOOOOONNOOOOOOOOOOOOOOOOOOOPPPPPPPPPPQQPPTA!H&!.9!!!<!!93!!,!!?&!3!,YPRSSSSSSSRRQQRRQQQQQQQQPPPPPPPPPPPPOOOOOOOOOOOOOOOOOOPPPPOOOOOOOOOOOOOOOOOOOOOOOPOOOSRRTPPPROVD9CKKMEHF=KM=DDRACDOJ>#!BUPRRTTSTSSRRRQRRRQQRRQQQQQQQQPPPPPPPPPOOOOOOOOOOOOOOOOOOOOOPPPPPPPPPPPPOOOOOOOOOOOOMR5239OLKHO8RROM?PJQT?;=GRUORNRPMQOMRMPGSNQSPRSSRRRQQQQQPPPPPPPPPPPOOOOOOOOOOOOOOOOOMNNOOOOOOOOOOOOOOOOPPPPPPPPPOOOOOOONMT!&/!#,*5!!-!('#!2\"T)EL'3A61=4<766?5A999DF@=CQQQQPPPPPPPPPPPPPPPOOOOOOOOOOOOONNNNMMMMMMMMMMMNOOOOOOOOOOOOOOOOOOOOOOOOOOMR.<SE/B,51/1)02,-M*Q59;>C'H9O98=8:M<M<=>CEDBAPQQPPPPPPPPPPPPPOOOOOOOOONNNNMMMMMMMMMMMMMMMMMMMMMMMMNNNOOOOOOOOOOOOOOOOOOMMOOMLNOMJRNOOMQOPMPNOMMREGQPOQPOPQPQPQQSOPRPQQPPPPPPPPOOPOOOOOOOOONNNMMMNMMMMMMNMNMKKKLLLLMMMMMMMMMMMMMMMNNNNNNNNOOOOOMMMLLLKKKLMLMMMMMLMMMMMOONPPOOOOOOOOOOOOOPQQPPOPOOOOPOOOOOOOOOONONMNNNNMNNNNNMMMMLLLLKKKKKKKLKLLLLLLMMMMMMMMMMMMMMMMMMMMMMLLLLKKLLMMMMMMMMMMMNNNOOOOOOOOOOOOOOOOOPPPPOOOOOOOOOOOOOOONNNNONNONNNMMMMLLLLLKKKKLKKKKKKKKKKKKKLKKKKKKLMLLMMMMMMMMMMMMMMLLLKKKKKLMLMMMMMMMMMMMMMNNOOOOOOOOOOOOOOOOOONNNNNNNNMMMMNMNNNNNMMMMLLLLLKKKKKLLLLKKKKKKKKKKKKKKKKKKKKKKKKKLLKKKKLLLLMLMMMMMLLLLLMMMMMMNMNONNMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMNOOOOONMMMMMLLLKKLLKKKKKKLKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKLLLLLMMMMMNOOOPPPQQPQPPOOONMMMMMMMMMMMMMMMMNMMMNNOOOOOOOONMMMLLLLLLLKKKLLLKKKKKKKKKKKKKKKKKKKKKKKKKJKJJKKKKKKKKKKKKLLLKLLKLLLLLLMMMNOOOPQQRQPQQPPPPPOOOOOOOOOOOOOOOOOOOOOONNMMMMLLLLLLLLLKKKLLLKKKKKKKKKKKKKJKKKKKKKKKKKKKKKKKKKKKJJKKKKKKKKLLLLLLLLLMMMMMMNOOOLCBBKRPOOPPPPPPPPPPPPOOOOOONNNMMMMMMMLLLLLLLLLLLLLLLKLKKKKKKKKKKKKKKLJJJJJJJJJJJKKKKKKKKKKKKKKKKKKKKKKKKKKKKKLLMMMMNOPPSC<?76HPQPOOOOOONOOOOOOONMMMMMMMLLLMMMMMLLLLLLMMMLLLKKKKKKKKKKKLLKKKLLHHHIIIIIIIJIIIIJJJJKKKKKKKKKKKKKKKKKKKKKLLLMMMOMKHG;=;148?BJQPPPPPPPOOOOOONMMMMMMMMMMMMMMMLLLLLLLLKLLKKKLLLLLLKKKKKKKKKKGGGGGGHHHHHHIIIIIIIIIIJJJKKJJKKKKKKKKLLLMMMMMMFA?=;1+8:;CB;4CMJJKIFHOOPPOOONMMMMMMMMMLLLLMLLLKKKKKKKKLLLLLLKKKKJJJKKJJJJEEEFFFFFFGGGGGGHHHHHHHIIIIIIIIIIIJJJJKKLLLLMNA9=@8&!!!:8<A>4(07::;==@;9JQNNMMLKKKKKKKKKKKKKKKKKKKKLLLKKKKJJJJJJJJIIJJJJJDDDDDDEDDEEEEEEFFFGGGGGGHHHHHHHHHIIIJJKKLMMIB=;=?6!!!!:,9@?8//559<@@<801AONMMLKKKKKKKKKKLLLKKLLKKKKKKJJJIIIIIIIIIIIIIIIIBBBBBCCCDDDDDDDDDDDEEEFFFFGGGGGGHHIJJJJKKJ?2--6<6.#!+@5)E@975358758@@@>9,EPMMLKKKKKKKKKKKKKJJKJJJJJIIIIIIIIIIHHHHHHHHGGHAAAAAABBBBBBBBCCCDCCDDDDDDEEEFFFGGGGGHIJL?3018::9983:60>@3!!)0/,-/6@@91)%CPLKJIIIIIIIIIIIIIIIIIIIHHHIIHHHHHGGGGGGGGGGFFG@@@@@@@@@@AAAABABBBBBCCCCCDDDEEFFFGGHHHEB?4*4506>BB:47AB=615.&!&5:752)!!\"-GLJIIHHHHHHHHHHIIIIHHHHHHGGGGGGGGFFFFFEFEEEEEE@@@@@@@?@@@@@@@@A@@AAABBBBBBBCDEFFGEA;9=?<3!$,69<A<5FHDB@BEE@2(#&-+&#!%.0(BMIIGGGGGGGGHHIIIIHIIHGGFFFEEEEEEEEEEEDEDEEEEE@@@@@@@@@@@@@@@@@@@@@@@AAAAABBCDEDA?6/6>=;93).30,).5>:9643.&&/86'&(!!**,+.LKIHGFFFEFFGGGGGGGGGGGFEEDDDDDDDDDDDCCCCCCCCCC@@@@@???@@@@@@@@@@@@@@@@@@@@ABBCC<?@9757:933)%('(!):>;3)!!!!!!-.(*,)#%(,6GKJIGGGFFFGGGGGGHHHHGFFFEEDDCCCCBBBBBBBBBBBBBBBAAAAA@@@@@@?@@@@A@@@@@@@@@@@@ABBD=9<@@649931*!&-0/36=93-!!!!!!!!!'.2+!7TMLJJIHGFEEEFFFFFFDB?>DFEDDCBBBBBBBABBAAAAAAABBBBBBBBBBAAA@@@@@@@AAAAAAA@@@@@@AABCDB97:416861*0698;1066:>7!!!!!!!&\"#%$!!>MIJJHGFFEEEEDDFD<<;5.3DCCCBAAAA@AAA@@@@A@@AAAAAABBBBBBBBBAAAAAAA@@ABBBBBAAAAAABBCDB8400/5999/*1688;8367AG9#!!!!!!!!!!&!%KMKHGFD?>@=ADDC401022,=EBBA@@@@@@@@@@@@@@@@@@@AABBBBBBBBBBAAAAAAAAAABBBBBBBAABCCEB@<4.)4@A=;;:<>@;5442239764/*!!!!!!#&'#-8448858?@:6564.0.16964ABBA@@@???@@@@@@@AAAA@AAA",
      "cols": 120,
      "rows": 37,
      "levels": 64,
      "aspect": 1.7777777777777777
    }
  },
  {
    "id": "d797eee0bf29",
    "title": "Muralia",
    "href": "https://www.muralia.at/",
    "year": 2025,
    "credits": [
      {
        "key": "f89156987bf0",
        "role": "Design",
        "name": "Sebastian Wieser"
      },
      {
        "key": "0ebc8e1a5b1e",
        "role": "Development",
        "name": "Edoardo Lunardi"
      }
    ],
    "awards": [
      {
        "key": "8fc7bf52c995",
        "organization": "Awwwards",
        "title": "Honorable Mention"
      },
      {
        "key": "e0a193182bb1",
        "organization": "CSSDA",
        "title": "Special Kudos"
      }
    ],
    "imageSrc": "/media/showcase/2d6f54ea28f4d35e3099be43fe7cedde3c2aebff.jpg",
    "alt": "Muralia website built on The Content Architecture",
    "lqip": "data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAALABQDASIAAhEBAxEB/8QAFwABAQEBAAAAAAAAAAAAAAAABgABBf/EACMQAAEEAgEDBQAAAAAAAAAAAAECAwQFABETITLRBhUxUnH/xAAUAQEAAAAAAAAAAAAAAAAAAAAC/8QAGhEBAAIDAQAAAAAAAAAAAAAAAQACERJRA//aAAwDAQACEQMRAD8AP+inL+tn2fuNhIdQFjjVyEg/mJTaTVzAFyn+M9e45qamG3OUUNEbV104rzndFXDU+kKZBGtdx846+gVwkDRbZGB59hMkSnHDJeVs/O95YzFLXgqAjJA39j5ywbW7Hqcn/9k=",
    "ascii": {
      "cells": "[\\[\\[[\\\\]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\][\\\\\\\\QNOOPPOOMP\\[`[ZZXZ```````````````````````````````````````````````````````````````````````````````````````````````^___]^_;7<<=;;<98Y[SPPPQQQQSRQPPPPPPPPPPQQMLMLLLLLLLMMMMLNMRZYYYYYXRONOOONOOOOOOOOPPPPPONNPQQQQRRSSPOOOOPPPPRRSUXUUXZZZZYZWXYYXMFEIILLIHJ\\W&!#!$#!!$\"!!!!!!!!!!!&\"16532110122220/0/7HGGHG@81.0//...-,-.,,,+,,+*'%%&''+,--..%!\"#$$#!#,.0/0./48<>FJJJGGHIOB4@53;KHE\\W'&$\"\"\"\"\"/%\"#\"\"#\"!\"\"\"\"#\"GURQQQQSTUSPPNMQQPLLMNMNOQOQQQQQQPPRQQPRRQQSTRPQRPOQQPLMMLONOMMQ=46=1<>==>>>GMLD82GJJN@30!&325D\\W'*\"$))\"(*\"$\"!\"\"\"'#\"!\"%&FSNFFBDDDGIA=BDDGGF?@<@DIFJGFJIJJHEJMMKJMGGDEHLPMNPMOJEFJJJKLQSL219G>LTQQQPQJ=2,*/HKLPA44*/.7EF]W,(),//)&\"!\"#\"\"\"!(*$\"\"##HUQE:?93;CJE;?E@DIF9?7699=E<29<>A@BB;AF;GEC=9;@C=FD;8:76=>191KSD+1;GEKSQPPQO3&,-,3HLLQA11.3269H]Y)*.,**'$\"!\"\"\"#!!\"$%(###HUQQC896:<;?DHIGFM?:=CAA<AG;5>=<?09CD=A?:>BGGCGG?I@:6=@=>;58:NSW73<ECMURQQPM5).--5LNNSA43'/.0=P]Z.'')$$$\"!!!!!!!!!##%()(FNG=@E?72/:FB8FC?7:BCDNIBJL;8BC;>@@D>7@>9/73@:H?2=A666>7::HD@OTV51;FCLTQPPPM6+/.,5OOPUA;F3.35=L]Z/'%)'\"#$)%\"!!!!!!!!!#$$B1+*8DCD>5:EE>BD=>D:?HDF@IB7656;<FEFB=EEB047//4;3@79C=A=;;LA>PSU54:E@LSPNOOM6*..+6OOPTA:3$#)+'C_Z,)*+,%\"#$\"\"!\"\"!\"!#\"!!!!HH7;<DC>A@B=>=AHAEFCLG>BDEFOB/DMGIB=CENUPA78778A=EC9?=BBFC?;EOTU44:FALSONOON6+/.-7OOPU@:0\"*,6,F^Z-'('+'\"!\"\"!'#!\"\"#\"!\"#!!IUME=FKEBE;@ADJ>1;EDEGEDEEJJICFOGEA>8BG;9GEAFBB>CKGI;>IFHFEDFPST129G@LSPOOOM6-0/,7OPPT?:6//33'E^Z-'*)*&&*))%'(#\"!\"!!!#!\"ISOGFEKI>8@@>AGD=CEBEGDEH@F?@9@H?>=>D=C7<8GDGIJ:6D<=56CBC:C;DPRT238F?LTPOPPM6*..+7PPPU=<2%99,2I^Y,'()*'&+'*++($!!\"!\"%\"\"#JTPA::;DL8BHB;GPOPKBDFHFFDLJD7B=57=B=<G:45EE@@83;LC:?843A==:BPRR229HAMTQPPPO6,0/.:PPPT<=@7JE-?U]Y-')(()$%$&**)&%$$%'%&('JTOAFJHEB;4>?:JEBAC<AGCFAKLPLALD>J@12AB585=<=548?EAD615@D<@;APSR109I?MTQRQRO94765?PPPT;@JA77/2L][5('),(*&&'''*''&)*(',**JTPBDGBA=<976@C:;;318@=<D@HBGCHFDDD=>FC9ED<8=3-28CGD9:?IE=93=PSQ337H>NSPQQRQ;/0.,<QQQU:=:*3.34H][E?7?F8((****'$#&''*+*'&HSODFG?AFCE;D:=A?C9:407EHCGFF@B9;GD@?DDA>A:@C?:+@JGD<=:FLH>8?PTR219J>NTQRSPG6.244?QQPT::94:-2KI][CACCEF>.&(())&%&&'&&$\"#ISNH<:FFB88DDEJ?=BAE=>ADG@G?@@GGD<<=BHJ7369?;BFB>HE>>?CB>ACCGOTR22:G=MRPM=2>5)'*-=QPQT9BE:H918H][CA@ABBEC7**,+(''&&$\"$$&IRMH=6AEIF>?BHE;=E>B?FHEBAF9DGED;742@JTD-5=;64=7/>@:=<@<66GDFPTQ569F>OSQG37P;//,*=RPQT9>>,04+$4\\[C?A@@A@BD:4.)-0,)((%'''KTNE@;BHOGLO=5CH?C=;@B><?AA/@GC;:@:8AEI;5<69<@A9@J6:;6205=B@?OVP59:G>OTQRTUP:4653?RQQS99-0:4-')[ZBA==@@AABDGD8/,,,(%&(''JSMBBDDEDBHI<6DL<B>ICB:9A>?6EH?<<>D29FA0;<76<B<EPM67;3BBBEA==NOM57:E=OSQQQRP8/10.>RQQS7@0\"'45!*[Y=CDB@?@BBCDFHID4-13*/)%LTNIFFB:DC;:>3D@;C>BC?=79>JE9@9AAC?05GD?AB76D@D@AKA>A<<F::<9I@/<679H>OSQQQSP:1310@RQPS7@A/7MD:;\\Z=;>CGEB@BCCE@9=GEJKD<1+KSNEFD?=>A:9EDGF?DD<?LLC@GL>B@<=>A:?GMLGBACB@FHBDNEFDJDG:6@BL@*126<I>PSRUTSL40443ARQQS7?</3EPMK][?<<=?FHGECCD?69GGHGFFE@MRND6138<<>=?BE:@=@>:8DIEGB<O=37:;B>=M?A?@:=EH@;CKA4?FABAF@>MI>A/5;G>PSQGCAD6)+.-@SPQS8<55,3:6H\\[=;>>>@CGLLCCDFFDDDDAAABORNKA=679;A=7:I@67=;+2FMG<F29:2;>AF=?QDCI=?8236;4F9+0727=;9EDQWO/7=JARTTD68E=23/'>SPQR84(37(!,E\\[@=@@DDB=30:LIEBABDB@?>@QSPBAC>+*.9EG9LF5=745/6><;C9>5;CIG8<?EE>AG8??;9:9G650+:E?::7?RUM-7?KBRTTWUH8+(.22ASQRT41,4623EK][CABE:.1+1A@=@@IECCA??>?PTOBHE@6<;BBD@J==AC@KA<@A@@:8@AFH;B=<<I>=>;?<797;E:C31GA@D><CRUK,7=I@RVUVU:13\"$/1ATSTT7>+)%?SPR^\\ECEE>=E?954(/?JKKHDCBAARTNDJGDAGHACFNH?FCBGGCDCGEH??>=@B7673@K@?49<6:8<:HBBC;;;?;68DRUK-:?KBPE@AC4+/!$*(?USUT7A4/05PLL]\\FEHILG700BFC>CGHJKG=85:PRMKKKJLNLJMMKLJINLIKJKGJMOIFHB>CDADCGJIKACIDFFGGMJHGFIJGCEDGPUH+:>H==((03*2E8.'!=USTS6A1,'/OKI]\\CC:7;7*.@HEFGFC>6+*''&+KKKNNNMOPQOPQQPRQPOQRRQQPPOPONMPOMMNOMNPQQOPQNPPQOSTURQRQPOMLMOJ8/66/4.,57@@HTRLCEPOPO58)203KGE][?=/!1868877632(($!'(+-+....,,+--,13434;BGGGFF56?FFFGGGGHGGHFEHJKKKMNLJJJI:6>HIJIJLKKKKMMDCCDCDFFFFFHKJJJIIIJJ2:+''=HA@\\Z::>4:>=:78640-,-,./1411-**)))*()(,*')*+/6=?@4(8@=====>>>>?@=<ABEEF=5CDCB?*%'*)*,=EDEEDDEFFFGGFFGFGFECBA??AABC/72)2@A?>[Z89@A><:8;7642343422442432,+++*,,+.+**+,+*+1.065/2886677767779:;612+):=<<<9+***'*8=<======>>?@@@@??>=<::99:;==.459A?==>[Y*).+*''(**,*)+)*+)\"$'#\"$&%%%%$%%%)**))(()(&%(,-1421000000001101'!\"\"(343341**'$$'14432222333344432110/....0134(-,),03.1Z[FCEBCDDDDCCCCCDDCCDDDCCCCCCCCCCCCDDEDDDDEEEEDGKJIIHHHHHHHHHHHHIFDDCEKKJJJJJKHCCFJJJJIIIIIHIIIIIHHGGGGGGGGHHIIEGFCBDDDI\\\\`]\\]^_\\^__`````````````````````````````````````````````````````````````````````````````````````````\\\\\\]\\\\\\]^]_\\^^_`_`_][\\[[[\\\\[\\\\\\]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\[[\\[[\\\\\\\\\\[\\[\\[[\\\\[",
      "cols": 120,
      "rows": 37,
      "levels": 64,
      "aspect": 1.7777777777777777
    }
  },
  {
    "id": "458d3dc91166",
    "title": "blink",
    "href": "https://www.blink.trade/",
    "year": 2026,
    "credits": [
      {
        "key": "cb982ddc5837",
        "role": "Design",
        "name": "Sebastian Wieser"
      },
      {
        "key": "3d13b62c1326",
        "role": "Development",
        "name": "Edoardo Lunardi"
      }
    ],
    "awards": [],
    "imageSrc": "/media/showcase/2ce1bfb9315017055ecb2efb9daaeda9ae53a02b.jpg",
    "alt": "blink website built on The Content Architecture",
    "lqip": "data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAALABQDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAMEB//EABwQAQACAwADAAAAAAAAAAAAAAEAAgMEESJBQv/EABUBAQEAAAAAAAAAAAAAAAAAAAEC/8QAGBEBAQEBAQAAAAAAAAAAAAAAAQARMQL/2gAMAwEAAhEDEQA/ANWdWjtGf75yVAxeOyr1lOHHW9fI7IAOVvpeyytvXYSsCoFThCORt//Z",
    "ascii": {
      "cells": "HIJJJG>LJJD?;620.+)'&!!!!!!!#&(+,/148=@GJLG?LKKKJJJJJJJIIIIJIIIIIIIJIIIIIIIJIIIIIIIJIIIIIIIJIIIIGEFGGLKKJEEEA?>><:==<<=?IIJJKG;LJJE?;830-,)'&\"!!!!!!%&)+,0249=@GJLD=LHIIGHHGHJJIIIIIIHIIIIIIIHIIIIIIIHHHHHIIIHIIIIIIIHIIGFFGH.(..PVSQOOLSTJEQS=>IJJJJI7KKKF?<840.,+(&%!!!!!$&(*,.0269?BIKO>;I=@B=CC=@JJJIJJJIIIIIJJJIIIIIJJJIIIIIJIIHIIIIJJIIIIIFFGFG8688LNLJGGFHJECGG=>HIJJJK6JLKGA=962.-+*(&%%!#%&')+,.047;?DJKN=ANKLLKJJKJJJJIIIJJIJJIIIJJIJJIIIJJJJJJJIIIHJJIIIJJIJJGFFGEGHGGDCCA?>><;<=<<>?IIJKJM8EMKHB?<830.-++)''%&((),,.0258=@EJKM8ELJKJJJJJJJJIJIJJJIIIJIJJJIIIJIJJJJJJJJIIIHIIJIIIIIIIGGFFFEEDDEEECA@??>>>????HIJKJM<?MKKE@=:62..,,+))&()*+,.0046:>BGJKJ6IKJJJIIIJJJIIHHHIIIIIHHHIIIIIHHHHJKJJKIIHHHIIIIIIIIIIGGFFFEEDDEEEB@??>====>??IJJKKLD:MLLHB?;852/..+++)*+++,./148;>BHJJB7IHJIIGGHHHHGGGGGGGGGGGGGGGGGGGGGGEB:?EIJHHHIHHJJIIIIHGHHGGFEEEFGEECBBABBABBBBHIJKKKH9GLLJFA>:7520/.--+,../01358<?BGLKL=?LJJJJIJJJJIJJIJJJJIJJIJJJJIJJIJJJGADCCIJIHHJJHJJJIIJJHIIIIHHIGIIIHHIIGIIIHHIIIIJLMLL>@MKLHC?=:7420//0..0001358;>AFJKLG<DLJJJIIIIJIHJIIIIJIHJIIIIJIHJIIIIIJKKKKJIIHHIIIIIIIIIIIIIJIIJIIIIJJIJIIIIJJIJIJJGBCAAA>?MKKGB?=:86421201223468;=@EJKKK?@GLKJJIIIIIIIIIIIIIIIIIIIIIIIIIIIIIJJJJJIIIHIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIJIJHDEBECB:KLKJGB?>;97644244468:=>@EJLJMBD@JKJJJIJJJIIIIIIIJIIIIIIIJIIIIIIIJIIJJJJJJHHHIIIIJIIIIIIIJIIIIIIIJIIIIIIIJIIIIIIJJLLLMJAJ?MKKJHC@?=;8784688:<=?AEIKJLGAHBMKKJJJJJJIIIIIIJJIIIIIIJJIIIIIIJJIHHIIHIJIHHIIIJJIIIIIIJJIIIIIIJJIIIIIIJJIIIIIGIIJJJKL?JEBMJKKHEB@?>==:;===?ABGJLKLJ?L@GLLKJJJJJIJIIIIIIIJIIIIIIIJIIIIIIIIIHIIIHIJIIIIIIIJIIIIIIIJIIIIIIIJIIIIIIIJIIIJIIIJJJKLFAOCCLKJKJGEBA@@=>@@BCFIKKJLJ?JK?MLLLKJIJIIJIIIHIIIJIIIHIIIJIIIHIIIJJIIIIIIJJIIHIIIJIIIHIIIJIIIHIIIJIIIHIIIJIIIIHJIIJJJKL?JLDBKKJJKJIGFEBCEGGJJKJKLG?IM=EGEFFEGJJIIJIIIIIIIJIIIIIIIJIIIIHIIJIIIIHIIJIIIIIIIJIIIIIIIJIIIIIIIJIIIIIIIJIIIIIJJIHIJJLFBLLF@GLKKJKLKJGJKLKKJJLKDBJLI8JBADAAFJJJJIIIIIIJJIIIIIIJJIIIIIIJJIIIIIIJJIIIIIIJJIIIIIIJJIIIIIIJJIIIIIIJJIIIIIHIJJHIJJJL?GKKJBBILLKKKKGJKLKLLKEBGMKLAILLMLLKKJJJJJIIJJIJJJIIJJIJJJIIJJIJJJIIJJIJJJIIJJIJJJIIJJIJJJIIJJIJJJIIJJIJJJIIJJIJIJIHIJJKH?LJKLGBBFJKLLJJLLKHCAEJLKLEALKJJJJJJJJJIJIIIIJJIJIIIIJJIJIIIIJJIJIIIIJJIJIIIIJJIJIIIIJJIJIIIIJJIJIIIIJJIJIIIJIIIIIIIIJILDBLJJLKIEDCDE=BECDEGJLJJLJ?LKJJJJJJJJJIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIJJIIHIJJJJLAELJJKLLKJJA8;FJKLKJJJLL?HKJJJKJJJJJJJJJIIIIIJJIIIIIIJJIIIIIIJJIIIIIIJJIIIIIIJJIIIIIIJJIIIIIIJJIIIIIIJJIIIIIHJJIIHIJJKKKL?GMJKKJJJKLKKKKJJJJJKL@EJJJIJJIIIIIHJJIIIIIHJJIIIIIGGGGGFGGFGGGGFGGFGGGGFGGFGGGGFGGFGGGGFGGFGGGGFGGFGGGGFGGHIIJIHIJJJJKKL@ELKJKKJJJJJJKKJJJLJ@FLIJJIIIIIHIJIIIJIHIJIIIJIHIIGGFFFEFFFFFFFEFFFFFFFEFGFFFGGEFGFFFGGEFGFFFGFEFFFFFFFEFFJJIJJIIIJJJJJJJABJLJJJJJJJJKJJJKG?GKJIIIIIHIIIIIIIIIIIIIIIIIIIIHGGFEEDCCCCBCCCCCDDDEEEEEFGFFFFFFFFFFGFFFFFFFGGFFGGFGGGFFHIIIHHIIIJC@???BD7GJKKJJJJJJJKHBBIKIHIIHIIIIHIIIIIJIHIIIIIJIHIIHGGGEBA@??????????@AAAABBBBBBCBBCBBCBBBBCBCDEEEEEEEEEEEFFHIIIIHJIIJJJJKKJKLEBEHJJJKJIGBBGJJJJIJIHHJJJIIJIIJJJIIJIIJJJIIJIFGGELLLLLLLMONMNNMMMLLLMLLMNNNNNNMMNNMMNNNNOOOOPPOPOPNGFGIHIHGIJIJJJJJJKJJLJFDCCCDCCEGJKJJJJIHIJIIIJIHIJIIIJIHIJIIIJIHIIGGEESSSSPPRRPQSPORRSSRQSSSSSTSSSSTSSSSSSRRSSSSSTUUVVVTGFIHHIHHIIJJJJJJJJJJJJKJJIJIJJKJJJJJJJIIIIJJIJIIIIJJIJIIIIJJIJIIIHGGEEQRPLLGVQJPPJJRSSVVXVVXVYWWXWXTVXVTUUVWRQPPRRSTTTTSGFIIHHHHIIIIJJJJJJJJJJJJJJJJJJJJJIIHIIIIIHIIIIIIIHIIIIIIIHIIIIIIIGFFEERSS6$60HFBSKAGEIEA,FJBH>JEGG@V7:GLJ402PQQQRRRSUTUTGFHIIHGHIHHJJIIIIHIJJJIJJJJJJJIJIIIJJHHIIIIJJIIIIIIJJIIIIIIJJIIIJHFGFEQRUL+A'&!!T(!-!&)+$'!!!6!\"!!!Q.\"!*!!#!OUPOPPPRSSSSFEGIIIIHJJIJIIIIIJIJJJJJJKJJJJIHJJHIIIIIJJIJIJIIJJIJIJIIJJIJIJIIJIFGFERSU,6DEE@7ALC-0;C<MP8?CJ6!6GAFE>9+FLGGBBKPLLLMPPPOEFJJJJKKKKKKKKLKKKLLKKLKKKKKJJJIIIIIIIJIIIIIIIJIIIIIIIJIIIIIIIJIIHGGECRRS$!-#\"!(!0Q!!-!!4G%(!!!.%!!#$!4!4P\"'!%)MMLLLMNNNDFJKJKKKKKLKKKLKKLLKKLLKJJJJJJJIHIIIIIIIIIIIIIJIIIIIIIJIIIIIIIJIIHGFEDRSSPOTKJPPQNSKPRNIQSQQMLSPPORLJPSOKSGE9BHJMLLLMMOODEJKMLLLLLLMMLLLLLMMNMLLLLLKJJJIIHIJJIIIIHIJJIIIIHIJJIIIIHIJJIIIIGFGEDQRQPRPSSRRSRPSSSSTSSSSVVUUVUTVUSPPRPVXXUTSPPPPRNNOBCJJEEGHGEGGFGGGIGFGGGGGGGEKLJJIIIIJJIIIIIIJJIIIIIIJJIIIIIIJJIIIJHEGEERSPMFEGPPPPPPPPQPPQQPQRRRRSRQRRQPONM^^PIYHMLIL^PONBEKI66899574;955786649866:7=GKJIJJIIIJIHIJIIIJIHIJIIIJIHIJIIIJIHIIFFEDSUSRRRRRQPPQQRRSRRSSSSSSSSSSRSSSPOOOSTSSRSRSRRRPPOCELJ:=;:<?;::;<8>:8=;8;;=HIGIKJJIIJJIIJIIIJJIIJIIIJJIIJIIIJJIIJIIHGFEDOPPPPPOOOOOOPPOPPPPPPPOPPPOOOOOOLKKKJJJJJJIIIJJKLLBEJLLLLLLLLLLLLLMLLLMLLLLLLLLJJIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIHFEECCCDCCCDCDCCBBBCCCCBBBBCBCBCCBBCB?=======>>>>=>????AD",
      "cols": 120,
      "rows": 37,
      "levels": 64,
      "aspect": 1.7777777777777777
    }
  },
  {
    "id": "a513151725b4",
    "title": "Creative Lives in Progress",
    "href": "https://creativelivesinprogress.com/",
    "year": 2025,
    "credits": [
      {
        "key": "a689c5905464",
        "role": "Agency",
        "name": "wild"
      },
      {
        "key": "7ab8e83f30a7",
        "role": "Design",
        "name": "Monde Marafane, Anna Mitterhauser"
      },
      {
        "key": "8d7efdbb496e",
        "role": "Development",
        "name": "Edoardo Lunardi, Alex Pagnotta"
      }
    ],
    "awards": [],
    "imageSrc": "/media/showcase/619d1accb39f837a13c75efe4e0af4a11977669a.jpg",
    "alt": "Creative Lives in Progress website built on The Content Architecture",
    "lqip": "data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAALABQDASIAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAAAAUHAQb/xAAiEAAABQQCAwEAAAAAAAAAAAAAAQIDEQQFEiEGMQcTIoH/xAAVAQEBAAAAAAAAAAAAAAAAAAAEBf/EAB8RAAICAQQDAAAAAAAAAAAAAAECAAMRBBIhIjEy8P/aAAwDAQACEQMRAD8At3JLrW014eap2XVNlG09DhrxeuSI5I0xRrUSVIP4k/kjLRi0OpTm8rFMkXcBLmck5CPZ1liUwAWVFWzu8ycqjTXGx+wOePjM8dv3J/ilKu7uE7WSolriJ3oAf285pUHr8IAanqI9CCoIn//Z",
    "ascii": {
      "cells": "````````````^]^]^``````````````````````````````````````````````````````````````````````````````````````````````````````````````````]HAGJE^``````````````````````````\\TUUU\\XUTY[UVV]VUVVUTZ[UVUWVUVV\\`````````````````````XTXX\\_YZ_X\\```````````````````````]KJJLK^``````````````````````````^YWZZ^\\YX\\^ZZ[_ZXZZZX\\^ZYXZ[YZY^`````````````````````\\Z\\\\^`]]`\\^````````````````````````^]\\\\]]]]]]]]]]]]]]]]]]]]]]]]]]]]]^^^^]^^^]]^^^]^^^^^^]]^^^_FJMNMMMMMT^]]]^^^^^]]]]]\\\\]^]]\\\\\\\\\\]^```````````````````````_UTTTTUUUVVWWWWWWWWWWWWWWWWWWVVUUUTTTTTTTTTTTTTTTTTTTTTTUUUW8CLKMKIIHLXXXXXYYXXXWWVVUTSSSSSSRSSST^``````````````````````_UUUUVVVVWWWWWWWWWWWWWWWWWWWWVVVVVVUUUUUUUUUUUUUUUTUUVVVVVXT6.003LOMNOYUKRPQQQQRTWVWVWVUUTTSSSTTU^``````````````````````_VVVVVVVVVWWWWWWWWWWWWWWWWWWWWWWWWVVVVVVVVVVVUUUVVXXWXXYXYZT2(0*)KUSMLT=4DDGJKKKMVVWWPQSUVWWWWUTU_``````````````````````_VVVVVVVVVWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWNOTSTOROWK3*6.-OI1&,9!#,3:86BD<UV[C!(,-.036=TVU_``````````````````````_WWWWWXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWXV!,DEI4=?:F8*)-4:!!,<IQRRRSNA12;VXW-!!$\"\"!!!&RWV_``````````````````````_WWWWXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWXWYS0=M?F6@D6C;()1.17:=BHLMRV\\``TE?R]C&!!!''&%#(PWV^``````````````````````_WWWWWXXXXXXXXXXXXXXXXXXXWWWWWWWWWWWWWWWWWWWWWXW[I%>M*2.QK79D-,/:D@<869BEMSVYZ\\X?PX0*$!%#&##\"$PZX_``````````````````````_VVVWXXXWXXXXXXXXXXXXXXXXWWWWWWWWWWXWWXXWWWWWXXW\\<!3F@@8A@0<9*'.GDCB=:9>FOUVZ\\[ZGPL.&!!!$##\"!#BMMV_`````````````````````_WPIEEGJKHFJLGLIFGIGISWVVVVVVVVVVVVVVVVVVVVVVVWW[3!4KC>?ECAF8-+2JD@>=<;80+)-7DLPJG<+$!!!\"!!!!$!$&-Z`````````````````````_VVWVVXXYXXYXXYVXXYXXYZYYZXXZXZZZZZZYZYZXZYYYZ[YX*!1H92<EBAJJ3/6?,%!!,1'!!!!$+-&,.?:\"\"&!!!&&&(())5``````````````````````_XMFC@DLHJJGJGJWJFDKKIHOLFSNHU>FJIH?FKLJSCBIKIDVS!!,AF6<;:DG?7+!)&#!!!\"(!!!!!)*9RTND*!!+..!!!!-!!=`_````````````````````_WTUJDE<5;D5IF6T88=9;:98@6OD5UC<:9;=>G12U>AD78=UL##/E@5>:9>J9&&!!!!!!!3G;1$&.=Q\\\\\\LH16187.&)+/#%!K`_````````````````````_VTURSVXXUQMVTTWORPSORTLXULRTLSWUXVRTUOLQTLNXZZZK899>@=><6>?6,,31+*'(0AICF55<KUXZWTBFUF-'/0KI63(*Y``````````````````````_XJ6=99<P82?9;7@596J=946Q>59;4@8(IE:;9;=84OKKYWZA4;@EFIJDBKLKG?AJFB@=<?>642587AOWXP>@D7=JPIGUD@68_``````````````````````_XNEUTVSSVVWWTWQVPRPTTVUWKRUUWYSGRWWWTSWVTYWUXXYB??;;==>=42>@K6!$>B@;4630.-)(-=JU]QDG9-8KYVGIHAKR```````````````````````^YD;8595826>:66IR0939?4=M6@@58699=T?:;@VXXVWXWYVFD=:7:=FKLDHFKG>BJF@:6;616JME=:IKFIFILOYRMM9)&(4F```````````````````````_VSOSORPRAFVROPVRTRRPQORWWVTMPPRLQ\\RPTSVVVVVWWXVNMJFEMIKFEHNMHIIKLI@>A@:56IY]WKT=09+'9>?KA>=-#(7R```````````````````````_XL@AE=<ADDBA@@<9D@;TECB@>@?BC=@C;<DB@BTWWWWWXXXZZ[[\\X,=/-6;732'(/*6?=>:857ELGLV@;99?@2.<?IIF=6?X_``````````````````````_XNEIEGBJJGGFHJHEO<4QIGGFIL@AGBDNGCHFIKTWVWWWXXXXXXYY[NHJKMMNNMKF58;<9;>AA@@>?LWXTNG=<@B?BFGDA;GZ_``````````````````````_VXYYZZ[ZZZZZYYZZXZXWYYZZYYYYZZZXZZZYYXVVVWWWWWXXXXXX\\I-+''('(?@C;2498678>;96?PWT[_]P8'&0-!'0$!F[^``````````````````````_VVUVUVVVWVWVVVVVVVVVUVVVVVVVVVVVVVVVVVVVVWWWWWWWWWXXYV?!!!!!!4>=A9/.1114J734EPUW\\\\\\`T;9<9'+)!!SY_``````````````````````_WMDHJGFOVVUVUUUVWWVVVVVVVVVVVVVVVVVVVVVVWWWWWWWWWWWXXXD*!!!!!6=>LRMFDEDIU;7CRXY\\\\\\]YRNPPSRLIJDVX_``````````````````````^VNIGILLLJLJLLILQVVUUUVVVVVVVVVVVUVVVVVVVVVVVVVVVVVVWWYK-!!!!!1<=VZY[ZZZYVGHSYWU[[\\ZRTUVWXZ[ZZZVV_```````````````````````ZZZZZ[Z[[Z[Z[Z[ZZZZZZZZZZZZZZZZZZZZZZZZZZZ[[[[[[[ZZ[[\\WF;;<>>JOP[[[ZZ[ZZ[RRVTUVW[ZXWXXYZZ[ZZZYZ[```````````````````````````````````````````````````````````````````````````````````````````````````````_`_`````````````````````````````````````````````````````````````````````````````````````````````______``````````````````````````````````````````````````````````^YZSUWWR\\```````````````````````````````````````````````````````````````````````````````````````````````````````````````^KFBGDEDX`````````````````````````````````````````````````````````````````````````````````ZRSUR]X````````````````````````__```````````````````````````````````````````````````````````````````````````````````````_^^^^`_````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````]XVUVVYWXXVVZ^^^^^^^^^^^^^^^^^^`[UUUUVVVVWVVVVVVYYXXYYYYYYYXWWV[]VUTUVVVVVVVVVVVXXXXXXXXXXXWWWWX_```````````````````````\\SPLMOTQSROOV]]]]]^^^^^^^^]]]]\\_YMIHGKKGHMIKKGIMVWWWWWWWWWWVUUTY\\PIHGJMHGLKILHIKTWWWVWWWVVVUUUUU^```````````````````````]^____^^^^_^^]]]]]^^^^^^^^]]]]]_YVWWXXYYYYYXXYXXWWWWWWWWWWWVVVUZ\\UWWWXXYYXXXXXXXWWWWWWWWWWWVVVVV_```````````",
      "cols": 120,
      "rows": 37,
      "levels": 64,
      "aspect": 1.7777777777777777
    }
  },
  {
    "id": "15bb88f65e0c",
    "title": "The Content Architecture",
    "href": "https://www.contentarchitecture.dev/",
    "year": 2026,
    "credits": [
      {
        "key": "8c039f4502c8",
        "role": "Design",
        "name": "Edoardo Lunardi"
      },
      {
        "key": "616b48c4fca0",
        "role": "Development",
        "name": "Edoardo Lunardi"
      }
    ],
    "awards": [],
    "imageSrc": "/media/showcase/3d4d11a7eca4cee6d7d9955e3009804699923b19.png",
    "alt": "The Content Architecture website built on The Content Architecture",
    "lqip": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAALCAYAAAB/Ca1DAAAACXBIWXMAAAsSAAALEgHS3X78AAAB/ElEQVQokXWS224SURSG5104znCGCQzHgXB4BzVRpwV9DhN9Bi/0EbxRb0xjQ8KhLYUSaBGYtJYCFShQ1Cf4zVrNxsbUi5VZOzv7m3/9/5J+b+Z4qCZXJva+fMb7d2/x5vUrPHn8CLqegqqq8Hq98Pv93IdCIa5oNIp8Pg/pf8Db5RTjyyEGvTY+ffyAHeMZAwKBAAPC4TA0TUMsFuOiPplMQvq5/sGP1zcTrs3qelt09+t2jnp1H8Udg2GkzufzsUICx+NxpFIphhFYml9f4vt5D+agC7PfwfnwlGt08Q2L2Yih9co+irsGgsEgFEWBw+GALMsM1jSNgZlMBrquQ5qMTPS6TbSbB2geVXF8WEGrUUW/d4LZ9AIbApLCXYNVEcxqtcLpdPI5EomwynQ6jWw2C4l8Ousco9tuoH92wp6Zgw7GoyGWizEDa5Wv7KHb7YbNZmMggT0eD/sq/COVEo13UCuj1ahxCMv5FVaLMft65+GMRzaeP4UiywwTQPJTVVUOiPz7O/Jpi1UR7N+0CXhYK/PILkWBxWKB3W6Hy+ViT9V7QPJymzKlSo8fBNbLePmiyCEQjNTR+GKFyEcCkpcSPbhf9AMxKp9Xdx6KlAlE6ggu9pGAiUQChUIBEilb30y3KukrenFXKe9xKKRI7KAIg2DU53I5lEol/AHQNkItaxUzHgAAAABJRU5ErkJggg==",
    "ascii": {
      "cells": "\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[ZZ\\SADBBBBBBBBBBBBBE5/*$&&)/'&'*/2(%&'''&&&&&&&&&%&%%%%\"#%##%&&&$'/646/$$/;3:264\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[ZZ^E'6(&)()&#('()$%)+++)+.,--*.*)+,'$''''&&&&&%%$$$(/($1/&+*&#!#%$!!'+523;:168;8\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[ZZ^E2A??@?@?@@>?C??@@@@??CAADB@BAAC5!'''%$$$%&'&))')*&$*('03153++&+&$!!'.2828966\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[ZZ[WMMMNNOOOOOONMNMQ;!'/0+&''&&&&&&%&$%&*+,1370&146660,5.\"!%)(,)-9/+5.'#!$.+.746\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[ZZZ[]]]]]^^^^^^]]]\\`C'53)''''''''&%&'1531591/73+(1962264520/63+*&'&,/57*&\"!08875\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[Z[Z]K5*%&''''''&'*,&&+(*21+33..-++*.(&11197'286941+&$*$'54%&+&3:\\[[[[[[ZZZZZZZZZZZ[[[[[[[[[[[[[[\\\\\\\\\\\\\\[[[[[[[[[[[\\\\[[[[[[Z^E#&''''''&%+,5,$(03).*$'(&',+.0((.$$(&*/60'06-69+!$(%/90!%65\\[[[ZZZZZZZZZZZZ[[[[[[[[[[[[[[[[\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[Z[Z_@!('''''%)85&!)53.''+,1382+74*.6342/71/6,1/%4251'33+!!'6.#'+[[ZZZZYYYYYZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ[[[[[[[[[[[[[Z_A!'&&'&$36+!.3**#*20/..*/+&''$$('(0.2,40046.4313&585,2*!+<-6[ZZZZZZYZZZZ[Z[[[[[ZZZ[Z[[ZZZZZZZZZYYZZZZZZZZZZ[[[\\\\\\\\\\[[[Z_A!'&&$*..$#44($&%-*$#$&%##%$$%&$$%&'-16+0440./$536446.:2!*,2[ZZYYUUWUUUWUXUUVUVWVVUWUTVYYYYYYYYYYYYYYXYYYZZZ[[\\\\\\\\\\[[[Z_A!''%*9-!-3)!'5+$$$&&&&&&&&%$$$$%$%$#$(*/534.53643621160,!*>[ZZYXUVWUSRVSWSTTRWUUSQVRTTZXYZXYZYYZXZZY[YZZYZZZ[\\\\\\\\\\\\[[[_@!'&(6*!15(!4/'%&&&&&&&&&&&&('*'&'$()'$)(-43+413.6-.38,\":.!,[ZYYXLFLLV\\XXZZXXUPZV[[TXOZWZYU[XTYYUZVUWNXVXZZZZ[\\\\\\\\\\[[[Z_A!'$'(\")7&%53%%&&&&&&&&'&&'(.12-02&+20,01.2*11.1235565325&%#[ZYYZR6Q6A@97PX8<B9I7;?DF5:P\\E8>AC><:C@AC8K9BZZZZ[\\\\\\\\\\[[[Z_A!'*&#+5$!/3!&&&&'''&&''&&-*'*((0-//2/221/5$*+&61(*947-07/;$[ZYXYYMXNUKIHVYJFQKLGHKIPLMR\\JHIC=FMIMNQOLOGIZZZZZ[\\\\\\\\[[[Z_A!(4&%0+!01!&&&&&'&&&&&&&'&&&$%$'&.002,1.0/.+).16(/0,/1:156-[ZYYYTNEVNXTPSJHR\\SRURUKUOTUWTRUTIULM^[Z[[Z\\\\ZZZZZ[[[[\\[[[Z_A!'%#-7\"&9*%&&'&&&&&&&&&&'&&&&%&#*0-/*/01-423$(6/66080366527[ZYYY9@6;@::C=[4H^8H35=?;D<?<>2:;D><?UVYYYYYYZZZZZZ[[[\\[[[Z_A!'&#30!-4#&&&&&&&&&&&&&&'&&*,/*(/.,..+4+0/,5*!105.355$-/858[YYYZRMRTMTTXR]SR[R[QMURSXTUOZMRSWTUPQWZZZZZZZZZZZZ[[[\\[[[Z_A!'&$2*\"10$&&&'&&&&&&&&&&''&(*./.0.-0*!+.4-1,0!*6,.5./616/-4[ZYYYXZXXZXYXZWXXWYVYZXYXVYXYWZZXXYYYYWWXWWXWXY[[ZZ[[[\\[[[Z_A!'&&$&#5/$&&&'&&&&&&&&&&''&&&#--('3*-\"(/--\"+.\"(542814(*)02*ZZYZYPNNMNQNMONOOPNNPMKQNLQNLMLPNMNPNOMNPONNPOQVUZZZ[[\\[[[Z_@!'&&&&%**%&&&&&&&&&&&&&&''&&&%(&!,,$&\",,.,1,/!*.32/*)**&454ZZZZYOORPOPROQPQMPQPNPORNQPNRXVVVVVWVWXWXWXWYXXWVZZZ[[\\[[[Z^@!'&&&&&),%&&&&&&&&&&&&&'&&&&&'&)0/$%#&4+\"/1*&!23..5)(!.:64;[ZZZZZYZY\\ZYYYYYYYZYYZZYYZYYZZ[ZZ[[[[[[[[[[[[[[[[ZZ[[[\\[[[Z^@!'&&&&&'.(&&&&&&&&&&&&&&&&&&&,+*)\"$$(1-2.2+0#$9-160;+!50.3;[ZZ[W/-0+0/,0/0*=]Z[[[\\\\[[[[[[[ZZZZZZ[[[ZZZZZZZZZZZ[[[\\[[[Z^@!&&&&&&&**&'&&&&&&&&&&&&&&&%%#%\"\"&'+3//.303\"%2*!'531!)735/-[ZZ[X1/2.32/112+=]Z[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZ[[[\\[[[Z_A!-'&&&&'&&&'&&&&&&&&&&&&&&'('(%,.0./11.,31$#)0((5,6'\"70918#[ZZZ[\\[[\\]]\\[[[\\\\[[ZZ[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZ[[[[\\[[[Z_A!3)$&&&&''&''&&&&&&&&&&((&%)0*+412).32./,!)7(!..0;)!2850/(#[ZZZZZZZZZZZZZZZZZZZZZZZZZZ[[[[[[[[[[[[[[[[[[[[[[[[[\\\\\\[[[Z^F!$&'$&&&&&''&&&&&&&&''&)00-//01'(1/130(!'21(%,6/0*!2+32;2!-[ZZ[[ZZZZ[[[[[[[[[[[[[\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[Z]J/$%6.!&'&''''''''''''&&%'-0/22&$.-&*&%-21*%',454!$596560!*:[[[[[[[[[[[[[[[[[[[[[[\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[Z_A-5$'/0&%'''''''''''''&&&*(('''&&'*+/.*1)$%&118+!'93,760!->2[[[[[[[[[[[[[[[[[[[[[\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[Z[Z_A!14&#57)$''&&'''''&''&&&../3)+3)/1,*&\"!!%.3.(&'3.5518*!,/03\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[\\\\[Z[Z^A!$.;,!*81%#&&&&&&'-'&&%%#!!!\"!$\"!!!\"&).4($(&*#,682.6#$77(*#[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ[[[[[[[[[[[[[[[[Z[Z_A\"($**()$*/3($%&'&&'&&%+*&..,+,'+0/0/2-,)')-5:1*683!!/;,##!*[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ[[ZZZZZZZZZZZZ[[Z[Z^A!''&$(80$&.52,'%$%%&&&'&&,.+-/$)-*(&'+,109.&.691(%.,2'!!&(-[[ZZZZZZZZZZZZZZZZZ[ZZZZZZZZZZZZZZZ[ZZZZ[[ZZ[ZZZZZZZZZ[[Z[Z^M0($''$&(16+&(/40.*&&&$$$%\")/+'01-13(041'*205-%'!$24&!!!*53/[[ZZZYZZZZZ[[[ZZZZYXYYYZZZ[ZZZ[ZYXYYZZZZ[[ZZYZZYX[ZZZZ[[ZZ\\T+/-+&\"%&%&,252)%'.4*$',+'&&'+)&+*,0/62/216($'(01$%$!%00=:6;6[[ZZZMOSPRZVUVZZZZTTUXVZZYTXXWUOMTXTZZZZ[ZZZUSPPROYZZZ[[ZZ]O!!&170%\"$&$#'.*.5-)'%$+2(-53/24&+520..+'((+1212*$%%$6FAKQSP5[[ZZZVUVVUYUTUZZZZ[[[ZZZZYTXXVTVUY[[ZZZZ[[ZZ[VUXZPYZZZ[[ZZ\\V.52%*2*1*$$&&$$'*/2032-+-*&)(((')))+)%1433--'\"!!&\"(462'3[]X5[ZZZZ[\\[[\\Z[\\[ZZZZZZZZZZZZ[ZZ[[[[ZZZZZZZ[[ZZZ[[[Z\\ZZZZ[[Z[Z`D&192%'094.'&&&&$$$$'**/20&05++55013+',(&###$'+67+$&0734C<B7",
      "cols": 120,
      "rows": 37,
      "levels": 64,
      "aspect": 1.7777777777777777
    }
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    "key": "review002",
    "name": "Julian Fella",
    "role": "Co-Founder, Good Fella",
    "quote": "We shipped the Good Fella site on an early version and it saved us tons of time. Six months in, we're still building pages and sections in an afternoon without fighting the setup.",
    "avatarSrc": "/media/avatars/julian-fella.jpg",
    "ascii": {
      "cells": "LKHFHHGGKMORSRQPNLNLIEA>:79;999:LLIFHIJLOOMKG@9656<?ADEA<9899989LLIHJMLJFA:51*$$'%.6:?DD@;989989LLIJMKC=9/#\",>C:944..18:<<:88877KKIKH>85,#'.>RZYPNK=8;737;988767KJIKA852&$4=@ECAQQJCHIA;89888888KJJNJ=86,)7ADEH:;JLEAHG<46788667LLJMQEAF@<@HOT_X;@[YCHPD32786677LJIJNMEHG@7:FISQ>BOU>?F?31687676JIHFILLLD>=89BHJ@JVYFJKA66876676IHFDEFIOOGAA;9:;=EOH?FFA?@@>;::9FECBABEHRTIE>3(&(5=,1<=8=ADDCEDBCBAABCDHNEAF<6FMR`[JH=1)+-046=CFBABCDGIJB:8645KUXTEC=0'$$##$$&,1EDFHIHE=4.,-4DHF?643.'%&$##%#\"#%KKJG@8.(#!#(*86,)()('$$&#!$%##%&JD=6,%!!!\"#\"!!#$#!!\"#\"\"$\"!#%##$&;3.'!!#$####!#&'%%&&$\"#%\"!#%###%",
      "cols": 32,
      "rows": 18,
      "levels": 64,
      "aspect": 1
    }
  },
  {
    "key": "review003",
    "name": "Elliott Mangham",
    "role": "Founder & Frontend Engineer",
    "quote": "Edo and I ran a client project on this together. The plumbing was already handled, so the week we'd normally lose to setup went into the creative work the client actually remembers.",
    "avatarSrc": "/media/avatars/elliott-mangham.png",
    "ascii": {
      "cells": "'')(('''''((*+-,)((''%%%$%$%&$\"$**+*******,15887960-+)()'&&&'&&'+,,,+++++-397--,073.1+++*)'''''(++,,,,,+-6@5./-/-37560+,++)('&&',,-....-08423,56BGBLJ9,*,,+)(&%&////////4;/%#-=NU[\\Z^F)+++,+*(&'0//////03HB4;=28<:L??M<-+++,+((*......-.3@?MG:IOT+6WTR3+-,+,,***,-...---28!>A*4LP'*GY`6*,++,,+**.-./././294;F'(;E0=IS[3*+++++*)*--.--.//266E\\7%,7ANV[G)++****))*---.//.-/44:UL2!!\"+/A;4')****))*-.//110014;4GD2'+1;TO@MB,)'')***-./111046A6(:>*,6@ZL8FGI@A;3+%&),--027ABD;!*95.4BWI5?DD>>8@JJA2'**,0<J=<:&'+34*7QD0=JJF;</5>FTMF())<E',.,1.693;71#!!,=>912++=;AG))*D.!<648:C;;F8+&*/'*48*6&'5'16",
      "cols": 32,
      "rows": 18,
      "levels": 64,
      "aspect": 1
    }
  },
  {
    "key": "review001",
    "name": "Malik Kotb",
    "role": "Web Designer & Engineer",
    "quote": "I opened the fetch layer and found the revalidation problem I'd burned two days on last project, already solved and committed. That one folder paid for the whole thing, and the rest is six years of decisions I'd have made the slow way.",
    "avatarSrc": "/media/avatars/malik-kotb.jpg",
    "ascii": {
      "cells": "[ZZZ[[\\\\]^_^^^]^^^__^\\[ZZZZXWVWW[ZZZ[\\]^^_][ZWSSTUZ[\\]]\\[ZZXWWWW[ZZZ[\\\\]]\\WA>5/.0-:BGSY[[ZYWWVWW[ZZZ[[[[YK6)'!%$#!'!$4IQYXWWWVWW[[ZZZZZXI+!.5=CB@@:1'$*AUWVVUVWVZ[ZZZYYWB''GV]]ZXUUM9&\"1OVUUVVVUYZZZZYXXQ,+GIHO]YKFD8!*DOUTSUVUSXYZZXXWXV@:?3(2M?-+37.BWWVTTUUTSWXYYWWVWVH@LTPAN8BPPCBQXWVTTUTTRVWXWUUUVTI9BWW@Q=C`Q8CPVUSRTTTTSUUVUUUUUTTG+=>CD@5H90RUUSQRSUTTRUUVUUUUTUUW6.EPKPG;&=\\ZWTSSSTSRRUVWWVVVVUSKB91;>B6'6<HJRVVUUUTRRUVWWWUQH=1-;SJ6=7.DR0;<.7CLSVUTSVWUPF:/&##(9PZSVRAMF9VN##%+6CMRTSI9-'%&&('%(@QUNEHQTOG*%)(&%&-;I=(\"%'(''''%$$*48<F@9+\"#&''(((%\"(,-..-,+++,--..**,+++.0.-,+,-.//-",
      "cols": 32,
      "rows": 18,
      "levels": 64,
      "aspect": 1
    }
  }
];
