# sheet.sh NN count cols
n=$1;c=${2:-39}; D=$(python3 -c "import json;print(json.load(open('w$n.json'))['dur'])"); bash bld.sh $n v$n stills $(python3 -c "print(','.join(str(round((i+.35)*$D/$c,2)) for i in range($c)))") 170 ${3:-13}
