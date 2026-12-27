cd /data/Hyperbzz-reseau; export TMPDIR=$PWD/fabrique/bruts/tmp
P=fabrique/bruts/tmp/ps; date -u
for t in 1 2 3; do nice -n 10 python3 fabrique/make.py ligne paris-sens --controle > $P/ligne.log 2>&1 && break; echo "ligne try $t failed"; tail -2 $P/ligne.log; sleep 60; done
cp fabrique/bruts/controle.svg fabrique/bruts/controle-paris-sens.svg; date -u; tail -4 $P/ligne.log
for t in 1 2 3 4 5; do nice -n 10 python3 fabrique/make.py carreaux paris-sens >> $P/carreaux.log 2>&1 && break; echo "carreaux try $t failed"; tail -2 $P/carreaux.log; sleep 60; done
date -u; tail -6 $P/carreaux.log
